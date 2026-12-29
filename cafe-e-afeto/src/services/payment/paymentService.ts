
import type { PaymentRequest, PaymentResult } from "./payment.types";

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
