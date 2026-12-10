const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("id-ID");

/** 285000000 -> "Rp 285.000.000". `null` returns the provided fallback label. */
export function formatRupiah(value: number | null, fallback: string): string {
  if (value === null) return fallback;
  return rupiah.format(value).replace(/ /g, " ");
}

/** 45200 -> "45.200 km" */
export function formatMileage(km: number): string {
  return `${number.format(km)} km`;
}

/** Formats a raw input value with thousand separators for display. */
export function formatNumber(value: number): string {
  return number.format(value);
}
