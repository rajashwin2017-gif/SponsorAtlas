"use client";

import { useCallback, useEffect, useState } from "react";

export type Currency = "USD" | "GBP" | "INR";
const KEY = "tsf-currency";
const EVENT = "tsf-currency";

function read(): Currency {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "USD" || v === "GBP" || v === "INR") return v;
  } catch {}
  return "USD";
}

/** Shared currency preference (US$ / £ / ₹) — same storage key and event as the design. */
export function useCurrency(): [Currency, (c: Currency) => void] {
  const [cur, setCurState] = useState<Currency>("USD");

  useEffect(() => {
    setCurState(read());
    const on = (e: Event) => setCurState((e as CustomEvent<Currency>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  const setCur = useCallback((c: Currency) => {
    setCurState(c);
    try {
      window.localStorage.setItem(KEY, c);
    } catch {}
    try {
      window.dispatchEvent(new CustomEvent(EVENT, { detail: c }));
    } catch {}
  }, []);

  return [cur, setCur];
}

export function currencyVals(cur: Currency, setCur: (c: Currency) => void) {
  return {
    usd: cur === "USD",
    gbp: cur === "GBP",
    inr: cur === "INR",
    pickUSD: () => setCur("USD"),
    pickGBP: () => setCur("GBP"),
    pickINR: () => setCur("INR"),
    curName: cur === "USD" ? "US dollars (US$)" : cur === "INR" ? "Indian rupees (₹)" : "pounds sterling (£)",
  };
}
