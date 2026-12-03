// Daily GBP exchange rates for showing and charging US$ / ₹ prices.
// Source: European Central Bank reference rates via frankfurter.app (free, no key).

export type FxRates = { GBP: 1; USD: number; INR: number; date: string; live: boolean };

// Used only if the rate service is unreachable; never charged without a live rate.
const FALLBACK: FxRates = { GBP: 1, USD: 1.338, INR: 129.1, date: "", live: false };

export async function getFxRates(): Promise<FxRates> {
  try {
    const res = await fetch("https://api.frankfurter.app/latest?from=GBP&to=USD,INR", {
      next: { revalidate: 6 * 60 * 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`FX ${res.status}`);
    const data = (await res.json()) as { date: string; rates: { USD: number; INR: number } };
    if (!data?.rates?.USD || !data?.rates?.INR) throw new Error("FX payload");
    return { GBP: 1, USD: data.rates.USD, INR: data.rates.INR, date: data.date, live: true };
  } catch (err) {
    console.error("[fx] using fallback rates", err);
    return FALLBACK;
  }
}
