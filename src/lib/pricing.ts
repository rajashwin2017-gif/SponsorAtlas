import { prisma } from "@/lib/prisma";
import type { FxRates } from "@/lib/fx";

export type Currency = "GBP" | "USD" | "INR";
export const PASS_MONTHS = 3;

/**
 * Pro prices in pence. Monthly comes from the admin-managed "pro" plan.
 * The 3-month pass is PRO_PASS_PRICE_MINOR if set, otherwise 2.5 months of the
 * monthly price rounded up to the next .99 (the design's ratio: £24.99 vs £9.99).
 */
export async function getProPrices(): Promise<{ monthly: number; pass: number }> {
  const plan = await prisma.plan.findUnique({ where: { planId: "pro" } }).catch(() => null);
  const monthly = plan?.monthlyPriceMinor && plan.monthlyPriceMinor > 0 ? plan.monthlyPriceMinor : 999;
  const env = Number(process.env.PRO_PASS_PRICE_MINOR);
  const pass = Number.isFinite(env) && env > 0 ? env : Math.ceil((monthly * 2.5 + 1) / 100) * 100 - 1;
  return { monthly, pass };
}

/** Convert a pence amount into the currency's minor unit at today's rate (₹ rounded to whole rupees). */
export function convertMinor(gbpMinor: number, cur: Currency, fx: FxRates): number {
  if (cur === "GBP") return gbpMinor;
  if (cur === "USD") return Math.round(gbpMinor * fx.USD);
  return Math.round((gbpMinor * fx.INR) / 100) * 100;
}
