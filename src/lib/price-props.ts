import { getFxRates } from "@/lib/fx";
import { getProPrices } from "@/lib/pricing";

/** Prices (in pounds) and today's rates in the shape the design's logic scripts expect. */
export async function getPriceProps() {
  const [p, fx] = await Promise.all([getProPrices(), getFxRates()]);
  return {
    gbp: { pm: p.monthly / 100, pp: p.pass / 100, xm: p.monthly / 100, xp: p.pass / 100 },
    fx: { GBP: 1 as const, USD: fx.USD, INR: fx.INR },
  };
}
