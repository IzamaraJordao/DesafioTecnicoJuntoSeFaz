import { afterEach, describe, expect, it, vi } from "vitest";

import {
  cancelDemoPayment,
  completeDemoPayment,
  createDemoPayment,
  simulateDemoFailure,
} from "../src/services/payment/paymentService";
import type { PaymentRequest } from "../src/services/payment/payment.types";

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
      resource: "pix",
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
      resource: "payments",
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

  it("returns a completed demo state", async () => {
    vi.useFakeTimers();

    const resultPromise = completeDemoPayment("DEMO-123", "pix");
    await finishDelay(500);

    await expect(resultPromise).resolves.toMatchObject({
      id: "DEMO-123",
      status: "completed",
      method: "pix",
      environment: "demo",
      simulated: true,
      resource: "pix",
    });
  });

  it("returns a cancelled demo state", async () => {
    vi.useFakeTimers();

    const resultPromise = cancelDemoPayment("DEMO-123", "credit_card");
    await finishDelay(500);

    await expect(resultPromise).resolves.toMatchObject({
      id: "DEMO-123",
      status: "cancelled",
      method: "credit_card",
      environment: "demo",
      simulated: true,
      resource: "payments",
    });
  });

  it("returns a failed demo state", async () => {
    vi.useFakeTimers();

    const resultPromise = simulateDemoFailure("DEMO-123", "pix");
    await finishDelay(500);

    await expect(resultPromise).resolves.toMatchObject({
      id: "DEMO-123",
      status: "failed",
      method: "pix",
      environment: "demo",
      simulated: true,
      resource: "pix",
    });
  });
});
