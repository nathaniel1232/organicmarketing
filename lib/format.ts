export function compactNumber(value = 0) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

export function percent(value: number) {
  return `${Math.round(value)}%`;
}
