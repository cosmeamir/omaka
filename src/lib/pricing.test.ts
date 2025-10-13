import { describe, expect, it } from "vitest";
import { calculatePrice, defaultPricingConfig } from "@/lib/pricing";

describe("calculatePrice", () => {
  it("aplica multiplicadores corretamente", () => {
    const result = calculatePrice(defaultPricingConfig, {
      ledLengthM: 1.2,
      sizeKey: "medium",
      fontKey: "script",
      colorMode: "multicolor",
      extras: ["dimmer"],
      currency: "AOA",
    });

    expect(result.total).toBeGreaterThan(0);
    expect(result.extras[0]?.key).toBe("dimmer");
  });
});
