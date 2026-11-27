import { describe, it, expect } from "vitest";
import { calculateInvoiceTotals } from "../../apps/api/src/modules/finance/finance.service";

describe("Financial Calculations (Decimal precision)", () => {
  it("calculates subtotal, discount, tax, and total without floating-point drift", () => {
    const result = calculateInvoiceTotals(
      [
        { quantity: 3, unitPrice: "19.99" },
        { quantity: 2.5, unitPrice: "120.00" },
      ],
      20,
      "9.97"
    );
    expect(result.subtotal).toBe("359.97");
    expect(result.taxAmount).toBe("70.00");
    expect(result.totalAmount).toBe("420.00");
  });
});
