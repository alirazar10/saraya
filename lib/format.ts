import { site } from "./site";

const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: site.currency,
  currencyDisplay: "code",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number | null): string {
  return amount === null ? "Price on request" : money.format(amount);
}
