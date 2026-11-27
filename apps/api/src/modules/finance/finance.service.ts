import Decimal from "decimal.js";

export interface InvoiceLineInput {
  quantity: number | string;
  unitPrice: number | string;
}

export function calculateInvoiceTotals(
  items: InvoiceLineInput[],
  taxRatePercent: number | string = 0,
  discountAmount: number | string = 0
) {
  const subtotal = items.reduce((acc, item) => {
    const line = new Decimal(item.quantity).mul(new Decimal(item.unitPrice));
    return acc.plus(line);
  }, new Decimal(0));

  const discount = new Decimal(discountAmount);
  const taxableBase = Decimal.max(0, subtotal.minus(discount));
  const taxAmount = taxableBase.mul(new Decimal(taxRatePercent).div(100)).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  const totalAmount = taxableBase.plus(taxAmount).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);

  return {
    subtotal: subtotal.toFixed(2),
    discount: discount.toFixed(2),
    taxAmount: taxAmount.toFixed(2),
    totalAmount: totalAmount.toFixed(2),
  };
}
