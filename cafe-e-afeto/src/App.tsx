
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Coffee,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import {
  checkoutSchema,
  type CheckoutFormData,
} from "./schemas/checkoutSchema";

import "./App.css";

function App() {
  const [checkout, setCheckout] = useState(false);
  const [feedback, setFeedback] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "pix",
    },
  });

  const onSubmit = async (data: CheckoutFormData) => {
    setFeedback("");

    // Por enquanto, somente validamos os dados.
    // Nenhum pagamento real é enviado nesta etapa.
    console.log("Dados validados:", data);

    setFeedback(
      "Dados validados! O próximo passo será configurar o fluxo de pagamento."
    );
  };

  return (
    <main>
      <header className="header">
        <div className="brand">
          <Coffee size={28} />
          <span>Café & Afeto</span>
        </div>

        <span className="header-label">
          CAFÉS ESPECIAIS
        </span>

        <ShoppingBag size={22} />
      </header>

      {!checkout ? (
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              UM CAFÉ, UMA EXPERIÊNCIA
            </span>

            <h1>
              Seu momento especial começa com um bom café.
            </h1>

            <p>
              Descubra cafés selecionados, aromas marcantes
              e sabores que transformam pequenos momentos.
            </p>

            <button onClick={() => setCheckout(true)}>
              Comprar agora <ArrowRight size={18} />
            </button>
          </div>

          <div className="product">
            <div className="coffee-image">☕</div>

            <span className="product-tag">
              MAIS VENDIDO
            </span>

            <h2>Café Especial Premium</h2>
            <p>Grãos selecionados · 250g</p>
            <strong>R$ 39,90</strong>
          </div>
        </section>
      ) : (
        <section className="checkout">
          <button
            className="back-button"
            onClick={() => setCheckout(false)}
          >
            ← Voltar à loja
          </button>

          <h1>Finalizar pedido</h1>
          <p>Informe seus dados para continuar.</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="name">Nome completo</label>
            <input
              id="name"
              {...register("name")}
              placeholder="Seu nome completo"
              aria-invalid={!!errors.name}
            />

            {errors.name && (
              <span className="field-error">
                {errors.name.message}
              </span>
            )}

            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="seu@email.com"
              aria-invalid={!!errors.email}
            />

            {errors.email && (
              <span className="field-error">
                {errors.email.message}
              </span>
            )}

            <label>Forma de pagamento</label>

            <label className="payment-option">
              <input
                type="radio"
                value="pix"
                {...register("paymentMethod")}
              />
              Pix
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="credit_card"
                {...register("paymentMethod")}
              />
              Cartão de crédito
            </label>

            {errors.paymentMethod && (
              <span className="field-error">
                {errors.paymentMethod.message}
              </span>
            )}

            <div className="order">
              <span>Café Especial Premium</span>
              <strong>R$ 39,90</strong>
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Validando..."
                : "Continuar para pagamento"}
              <ArrowRight size={18} />
            </button>

            {feedback && (
              <p className="success-message" role="status">
                {feedback}
              </p>
            )}
          </form>

          <p className="security">
            <ShieldCheck size={18} />
            Ambiente demonstrativo. Nenhum pagamento foi realizado.
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
