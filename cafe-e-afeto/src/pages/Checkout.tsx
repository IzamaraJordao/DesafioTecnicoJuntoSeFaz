import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";

import { formatCurrency, type CartItem } from "../data/product";
import { checkoutSchema, type CheckoutFormData } from "../schemas/checkoutSchema";
import {
  cancelDemoPayment,
  completeDemoPayment,
  createDemoPayment,
  simulateDemoFailure,
} from "../services/payment/paymentService";
import type { PaymentResult } from "../services/payment/payment.types";

interface CheckoutProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onBack: () => void;
}

const resultTitle: Record<PaymentResult["status"], string> = {
  pending: "Pagamento iniciado",
  completed: "Concluído (demonstração)",
  cancelled: "Cancelado (demonstração)",
  failed: "Falha simulada",
};

const methodLabel = {
  pix: "Pix",
  credit_card: "Cartão",
} as const;

export function Checkout({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onBack,
}: CheckoutProps) {
  const [feedback, setFeedback] = useState("");
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);
  const [isUpdatingResult, setIsUpdatingResult] = useState(false);
  const [isStartingPayment, setIsStartingPayment] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "pix",
    },
    shouldUnregister: true,
  });
  const selectedMethod = useWatch({ control, name: "paymentMethod" });
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const onSubmit = async (data: CheckoutFormData) => {
    setFeedback("");
    setPaymentResult(null);
    setIsStartingPayment(true);

    try {
      const request = {
        amount: total,
        method: data.paymentMethod,
        customerName: data.name,
        customerEmail: data.email,
      };
      const result = await createDemoPayment(request);
      setPaymentResult(result);
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Não foi possível iniciar a demonstração. Tente novamente.",
      );
    } finally {
      setIsStartingPayment(false);
    }
  };

  const showDemoOutcome = async (status: "completed" | "cancelled" | "failed") => {
    if (!paymentResult || paymentResult.status !== "pending" || isUpdatingResult) return;

    setIsUpdatingResult(true);
    setFeedback("");
    try {
      const showOutcome = {
        completed: completeDemoPayment,
        cancelled: cancelDemoPayment,
        failed: simulateDemoFailure,
      }[status];
      const result = await showOutcome(paymentResult.id, paymentResult.method);
      setPaymentResult(result);
    } catch {
      setFeedback("Não foi possível exibir este cenário. Tente novamente.");
    } finally {
      setIsUpdatingResult(false);
    }
  };

  return (
    <main className="checkout-page">
      <button className="back-link" type="button" onClick={onBack}>
        ← Continuar comprando
      </button>
      <div className="checkout-heading">
        <p className="eyebrow">SEU CAFÉ, QUASE A CAMINHO</p>
        <h1>Finalizar pedido</h1>
        <p className="payment-test-note">
          Demonstração local: nenhum pagamento real será autorizado ou cobrado.
        </p>
      </div>

      <div className="checkout-layout">
        <section className="checkout-form-column" aria-label="Dados do pedido">
          <form className="checkout-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-section-heading">
              <span>01</span>
              <div>
                <h2>Seus dados</h2>
                <p>Para identificar esta solicitação demonstrativa.</p>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="name">Nome completo</label>
              <input
                id="name"
                autoComplete="name"
                placeholder="Ex.: Ana Souza"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                {...register("name")}
              />
              {errors.name && (
                <span className="field-error" id="name-error">
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <span className="field-error" id="email-error">
                  {errors.email.message}
                </span>
              )}
            </div>

            <fieldset className="payment-fieldset">
              <legend>Forma de pagamento</legend>
              <p>Escolha como prefere continuar.</p>
              <label className="payment-option">
                <input
                  type="radio"
                  value="pix"
                  {...register("paymentMethod", { onChange: () => setPaymentResult(null) })}
                />
                <span>
                  <strong>Pix</strong>
                  <small>Simulação de pagamento instantâneo</small>
                </span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  value="credit_card"
                  {...register("paymentMethod", { onChange: () => setPaymentResult(null) })}
                />
                <span>
                  <strong>Cartão</strong>
                  <small>Simulação de método</small>
                </span>
              </label>
              {errors.paymentMethod && (
                <span className="field-error">{errors.paymentMethod.message}</span>
              )}
            </fieldset>

            {selectedMethod === "credit_card" && (
              <p className="payment-test-note">
                Este fluxo é demonstrativo. Nenhum dado de cartão será solicitado ou
                enviado.
              </p>
            )}

            <button
              className="primary-button submit-button"
              type="submit"
              disabled={isStartingPayment}
              aria-busy={isStartingPayment}
            >
              {isStartingPayment
                ? "Preparando pedido..."
                : selectedMethod === "pix"
                  ? "Continuar com Pix"
                  : "Continuar com cartão"}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            {feedback && (
              <p className="error-message" role="alert">
                {feedback}
              </p>
            )}
          </form>

          {paymentResult && (
            <section
              className={`payment-result result-${paymentResult.status}`}
              aria-live="polite"
              aria-atomic="true"
            >
              <h2>{resultTitle[paymentResult.status]}</h2>
              <p>{paymentResult.message}</p>
              <p>Método escolhido: {methodLabel[paymentResult.method]}</p>
              <small>Referência local: {paymentResult.id}</small>
              {paymentResult.status === "pending" &&
                paymentResult.method === "pix" &&
                paymentResult.pixCode && (
                  <div className="pix-code-panel">
                    <span>Código Pix demonstrativo · simulado e não pagável</span>
                    <code>{paymentResult.pixCode}</code>
                  </div>
                )}
              {paymentResult.status === "pending" && (
                <div className="payment-actions" aria-label="Cenários demonstrativos">
                  <p>Ver outros estados da demonstração:</p>
                  <button
                    type="button"
                    disabled={isUpdatingResult}
                    onClick={() => showDemoOutcome("completed")}
                  >
                    {isUpdatingResult ? "Carregando..." : "Exibir conclusão demonstrativa"}
                  </button>
                  <button
                    type="button"
                    disabled={isUpdatingResult}
                    onClick={() => showDemoOutcome("cancelled")}
                  >
                    {isUpdatingResult ? "Carregando..." : "Simular cancelamento local"}
                  </button>
                  <button
                    type="button"
                    disabled={isUpdatingResult}
                    onClick={() => showDemoOutcome("failed")}
                  >
                    {isUpdatingResult ? "Carregando..." : "Exibir falha simulada"}
                  </button>
                </div>
              )}
            </section>
          )}
        </section>

        <aside className="order-summary" aria-labelledby="order-summary-title">
          <p className="summary-topline">
            RESUMO · {String(itemCount).padStart(2, "0")} {itemCount === 1 ? "ITEM" : "ITENS"}
          </p>
          <h2 id="order-summary-title">Seu pedido</h2>
          {items.map(({ product, quantity }) => (
            <div className="summary-line-item" key={product.id}>
              <div className="summary-product">
                <img src={product.imageUrl} alt="" />
                <div>
                  <strong>{product.name}</strong>
                  <span>Grãos inteiros · {product.weight}</span>
                  <span>{formatCurrency(product.price)} / pacote</span>
                </div>
              </div>
              <div className="cart-item-controls">
                <div
                  className="quantity-control"
                  aria-label={`Quantidade de ${product.name}`}
                >
                  <button
                    type="button"
                    aria-label={`Diminuir ${product.name}`}
                    disabled={quantity <= 1 || isStartingPayment || paymentResult?.status === "pending"}
                    onClick={() => {
                      setPaymentResult(null);
                      onUpdateQuantity(product.id, quantity - 1);
                    }}
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <output aria-live="polite">{quantity}</output>
                  <button
                    type="button"
                    aria-label={`Aumentar ${product.name}`}
                    disabled={quantity >= 10 || isStartingPayment || paymentResult?.status === "pending"}
                    onClick={() => {
                      setPaymentResult(null);
                      onUpdateQuantity(product.id, quantity + 1);
                    }}
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
                <strong className="line-item-total">
                  {formatCurrency(product.price * quantity)}
                </strong>
                <button
                  className="remove-item-button"
                  type="button"
                  aria-label={`Remover ${product.name} da sacola`}
                  disabled={isStartingPayment || paymentResult?.status === "pending"}
                  onClick={() => {
                    setPaymentResult(null);
                    onRemoveItem(product.id);
                  }}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
