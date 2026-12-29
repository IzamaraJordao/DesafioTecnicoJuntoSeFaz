export type PaymentMethod = "pix" | "credit_card";

export type PaymentStatus = "pending" | "completed" | "cancelled" | "failed";
export type PaymentEnvironment = "demo" | "staging";

export interface PaymentRequest {
  amount: number;
  method: PaymentMethod;
  customerName: string;
  customerEmail: string;
}

export interface PaymentResult {
  id: string;
  status: PaymentStatus;
  method: PaymentMethod;
  environment: PaymentEnvironment;
  simulated: true;
  message: string;
  pixCode?: string;
  resource: "pix" | "payments";
}
