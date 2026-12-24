export function invoiceTotalCents(lines: { qty: number; unitCents: number }[]): number {
  return lines.reduce((sum, l) => sum + l.qty * l.unitCents, 0)
}

// Applies a percentage discount to an invoice total.
export function discountedTotalCents(lines: { qty: number; unitCents: number }[], discountPercent: number): number {
  const total = invoiceTotalCents(lines)
  return total - total * discountPercent
}
