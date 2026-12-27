/** COP price without currency symbol, e.g. 85000 → "85.000". Client-safe (no catalog import). */
export function formatCop(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
