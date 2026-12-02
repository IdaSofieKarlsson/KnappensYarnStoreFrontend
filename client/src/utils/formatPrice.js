// Formats a number as Swedish kronor, e.g. 117 -> "117 kr".
const formatter = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
  maximumFractionDigits: 0,
});

export function formatPrice(amount) {
  return formatter.format(amount);
}
