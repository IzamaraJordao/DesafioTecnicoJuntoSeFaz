
import type {
  PaymentMethod,
  PaymentRequest,
  PaymentResult,
  PaymentStatus,
} from "./payment.types";

const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function createDemoPayment(
  request: PaymentRequest,
): Promise<PaymentResult> {
  await wait(900);

  if (!Number.isFinite(request.amount) || request.amount <= 0) {
    throw new Error("Valor do pedido inválido.");
  }

  if (!request.customerName.trim() || !request.customerEmail.trim()) {
    throw new Error("Dados do cliente incompletos.");
  }

  const id = `DEMO-${Date.now()}`;

  return {
    id,
    status: "pending",
    method: request.method,
    environment: "demo",
    simulated: true,
    message: "Demonstração iniciada. Nenhuma cobrança foi realizada.",
    pixCode:
      request.method === "pix" ? `CAFE-E-AFETO-DEMO-NON-PAYABLE-${id}` : undefined,
  };
}

async function showDemoOutcome(
  paymentId: string,
  method: PaymentMethod,
  status: Exclude<PaymentStatus, "pending">,
): Promise<PaymentResult> {
  await wait(350);

  const messages: Record<typeof status, string> = {
    completed:
      "Conclusão demonstrativa. Isto não confirma, autoriza nem realiza um pagamento.",
    cancelled:
      "Cancelamento local da demonstração. Nenhuma cobrança foi iniciada.",
    failed:
      "Falha simulada para demonstrar a interface. Nenhuma resposta veio da gateway.",
  };

  return {
    id: paymentId,
    status,
    method,
    environment: "demo",
    simulated: true,
    message: messages[status],
  };
}

export function completeDemoPayment(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  return showDemoOutcome(paymentId, method, "completed");
}

export function cancelDemoPayment(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  return showDemoOutcome(paymentId, method, "cancelled");
}

export function simulateDemoFailure(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  return showDemoOutcome(paymentId, method, "failed");
}
