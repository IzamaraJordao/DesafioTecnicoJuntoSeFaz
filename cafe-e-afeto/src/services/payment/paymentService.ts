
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
    message: "Solicitação iniciada.",
    pixCode:
      request.method === "pix" ? `CAFE-E-AFETO-DEMO-NON-PAYABLE-${id}` : undefined,
    resource: request.method === "pix" ? "pix" : "payments",
  };
}

interface GatewayResponse {
  id?: unknown;
  status?: unknown;
  method?: unknown;
  pix_code?: unknown;
  message?: unknown;
}

function mapStatus(status: unknown): PaymentStatus {
  if (status === "approved" || status === "completed" || status === "paid") {
    return "completed";
  }
  if (status === "cancelled" || status === "canceled") return "cancelled";
  if (status === "declined" || status === "failed" || status === "rejected") {
    return "failed";
  }
  return "pending";
}

async function gatewayRequest(
  path: string,
  body?: Record<string, unknown>,
): Promise<GatewayResponse> {
  const response = await fetch(`/__juntossefaz${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const payload = (await response.json().catch(() => ({}))) as GatewayResponse;
  if (!response.ok) {
    const message = typeof payload.message === "string" ? payload.message : null;
    throw new Error(message ?? `A gateway respondeu com erro (${response.status}).`);
  }
  return payload;
}

export async function createStagingPayment(
  request: PaymentRequest,
): Promise<PaymentResult> {
  if (!Number.isFinite(request.amount) || request.amount <= 0) {
    throw new Error("Valor do pedido inválido.");
  }

  const resource = request.method === "pix" ? "pix" : "payments";
  const payload = await gatewayRequest(`/${resource}`, {
    amount: Number(request.amount.toFixed(2)),
    currency: "BRL",
    reference: `cafe-e-afeto-${Date.now()}`,
    method: request.method,
  });

  if (typeof payload.id !== "string") {
    throw new Error("A resposta da gateway não trouxe um identificador de pagamento.");
  }

  return {
    id: payload.id,
    status: mapStatus(payload.status),
    method: request.method,
    environment: "staging",
    simulated: true,
    message: "Solicitação criada no sandbox; a resposta é simulada e não representa pagamento real.",
    pixCode: typeof payload.pix_code === "string" ? payload.pix_code : undefined,
    resource,
  };
}

export async function updateStagingPayment(
  payment: PaymentResult,
  action: "approve" | "cancel" | "decline",
): Promise<PaymentResult> {
  const payload = await gatewayRequest(
    `/${payment.resource}/${encodeURIComponent(payment.id)}/${action}`,
  );
  const fallback: PaymentStatus =
    action === "approve" ? "completed" : action === "cancel" ? "cancelled" : "failed";

  return {
    ...payment,
    status: payload.status ? mapStatus(payload.status) : fallback,
    message: `Estado atualizado no sandbox (${action}); resultado simulado, sem cobrança real.`,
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
    message: "Demonstração concluída com sucesso.",
    resource: method === "pix" ? "pix" : "payments",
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
    message: "Solicitação cancelada.",
    resource: method === "pix" ? "pix" : "payments",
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
    message: "Não foi possível concluir a solicitação.",
    resource: method === "pix" ? "pix" : "payments",
  };
}
