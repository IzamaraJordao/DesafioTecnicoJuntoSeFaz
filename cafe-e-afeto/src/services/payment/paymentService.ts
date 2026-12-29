
import type {
  PaymentMethod,
  PaymentRequest,
  PaymentResult,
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

export async function completeDemoPayment(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  await wait(500);

  return {
    id: paymentId,
    status: "completed",
    method,
    environment: "demo",
    simulated: true,
    message:
      "Estado de sucesso exibido para demonstração. Nenhum pagamento foi autorizado ou realizado.",
  };
}

export async function cancelDemoPayment(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  await wait(500);

  return {
    id: paymentId,
    status: "cancelled",
    method,
    environment: "demo",
    simulated: true,
    message: "Estado de cancelamento simulado. Nenhuma cobrança foi realizada.",
  };
}

export async function simulateDemoFailure(
  paymentId: string,
  method: PaymentMethod,
): Promise<PaymentResult> {
  await wait(500);

  return {
    id: paymentId,
    status: "failed",
    method,
    environment: "demo",
    simulated: true,
    message: "Estado de falha simulado. Nenhuma cobrança foi realizada.",
  };
}
