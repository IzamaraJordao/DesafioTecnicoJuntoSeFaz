import { describe, expect, it } from "vitest";

import { checkoutSchema } from "../src/schemas/checkoutSchema";

describe("checkout form validation", () => {
  it("accepts a complete customer and payment method", () => {
    expect(
      checkoutSchema.safeParse({
        name: "Ana Souza",
        email: "ana@example.com",
        paymentMethod: "pix",
      }).success,
    ).toBe(true);
  });

  it("rejects an incomplete name, invalid email, and missing method", () => {
    expect(
      checkoutSchema.safeParse({
        name: "Ana",
        email: "email-invalido",
        paymentMethod: "",
      }).success,
    ).toBe(false);
  });
});
