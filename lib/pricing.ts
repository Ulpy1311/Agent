/**
 * Pricing utilities — used for displaying native provider costs.
 *
 * This is a CHAT PLAYGROUND, not an API provider. We never mark up prices —
 * these helpers exist so the UI can show what each model costs natively.
 */

const USD_TO_IDR = 16_000;

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount);
}

export function calculateModelCost(
  avgInputTokens: number,
  avgCachedTokens: number,
  avgOutputTokens: number,
  inputPrice: number,
  outputPrice: number,
  cachedReadPrice: number,
  requests: number
): { totalCostUSD: number; costPerRequestUSD: number; idrPerRequest: number } {
  const costPerRequest =
    (avgInputTokens / 1_000_000) * inputPrice +
    (avgCachedTokens / 1_000_000) * cachedReadPrice +
    (avgOutputTokens / 1_000_000) * outputPrice;

  return {
    totalCostUSD: costPerRequest * requests,
    costPerRequestUSD: costPerRequest,
    idrPerRequest: costPerRequest * USD_TO_IDR,
  };
}

export { USD_TO_IDR };
