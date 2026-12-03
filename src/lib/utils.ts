import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatGBP(n: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-GB").format(n);
}

export function timeAgo(iso: string | null): string {
  if (!iso) return "No recent activity";
  const then = new Date(iso).getTime();
  const now = new Date("2026-06-17T00:00:00Z").getTime();
  const days = Math.round((now - then) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.round(days / 7)} weeks ago`;
  if (days < 365) return `${Math.round(days / 30)} months ago`;
  return `${Math.round(days / 365)} years ago`;
}

/** Short visa-route labels as used in the design ("Skilled Worker, GBM"). */
export function shortRoutes(routes: string[]): string {
  const short = routes.map((r) =>
    /^Global Business Mobility/i.test(r)
      ? "GBM"
      : /^Government Authorised Exchange/i.test(r) || /^Temporary Worker: Government Authorised Exchange/i.test(r)
      ? "GAE"
      : r.replace(/^(Temporary Worker|Worker):\s*/i, "")
  );
  return Array.from(new Set(short)).join(", ");
}
