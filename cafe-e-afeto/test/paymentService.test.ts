import { afterEach, describe, expect, it, vi } from "vitest";

import {
  cancelDemoPayment,
  completeDemoPayment,
  createDemoPayment,
  simulateDemoFailure,
} from "../src/services/payment/paymentService";
import type { PaymentMethod, PaymentRequest, PaymentStatus } from "../src/services/payment/payment.types";

const pixRequest: PaymentRequest = {
  amount: 39.9,
  method: "pix",
  customerName: "Ana Souza",
  customerEmail: "ana@example.com",
};

async function finishDelay(milliseconds: number) {
  await vi.advanceTimersByTimeAsync(milliseconds);
}

describe("payment mock", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("creates a pending Pix result marked as a non-payable demo", async () => {
    vi.useFakeTimers();
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const resultPromise = createDemoPayment(pixRequest);
    await finishDelay(900);
    const result = await resultPromise;

    expect(result).toMatchObject({
      status: "pending",
      method: "pix",
      environment: "demo",
      simulated: true,
    });
    expect(result.id).toMatch(/^DEMO-\d+$/);
    expect(result.pixCode).toContain("NON-PAYABLE");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("does not create a Pix code for a card demo", async () => {
    vi.useFakeTimers();

    const resultPromise = createDemoPayment({ ...pixRequest, method: "credit_card" });
    await finishDelay(900);
    const result = await resultPromise;

    expect(result).toMatchObject({
      status: "pending",
      method: "credit_card",
      environment: "demo",
      simulated: true,
    });
    expect(result.pixCode).toBeUndefined();
  });

  it.each([
    { ...pixRequest, amount: 0 },
    { ...pixRequest, amount: Number.NaN },
  ])("rejects an invalid amount", async (request) => {
    vi.useFakeTimers();

    const rejection = expect(createDemoPayment(request)).rejects.toThrow(
      "Valor do pedido inválido.",
    );
    await finishDelay(900);
    await rejection;
  });

  it("rejects missing customer information", async () => {
    vi.useFakeTimers();

    const rejection = expect(
      createDemoPayment({ ...pixRequest, customerName: "  " }),
    ).rejects.toThrow("Dados do cliente incompletos.");
    await finishDelay(900);
    await rejection;
  });

  it.each([
    ["completed", completeDemoPayment, "não confirma, autoriza nem realiza"],
    ["cancelled", cancelDemoPayment, "Nenhuma cobrança foi iniciada"],
    ["failed", simulateDemoFailure, "Nenhuma resposta veio da gateway"],
  ] as const)("shows %s only as a local demo outcome", async (status, showOutcome, message) => {
    vi.useFakeTimers();

    const resultPromise = showOutcome("DEMO-123", "pix");
    await finishDelay(350);
    const result = await resultPromise;

    expect(result).toMatchObject({
      id: "DEMO-123",
      status: status as PaymentStatus,
      method: "pix" as PaymentMethod,
      environment: "demo",
      simulated: true,
    });
    expect(result.message).toContain(message);
    expect(result.pixCode).toBeUndefined();
  });
});
