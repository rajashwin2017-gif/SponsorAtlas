"use client";

import { useRouter } from "next/navigation";
import { useDC } from "@/components/design/dc-runtime";
import { MainLogic } from "@/components/design/logic/Main";
import { MainView } from "@/components/design/views/Main";
import type { PriceProps } from "@/components/design/pages/billing";
import { useApplyTracking } from "@/components/design/use-apply-tracking";

export function HomePage(props: PriceProps & { jobCountries: string[]; jobs: any[]; reviewedLine: string }) {
  const router = useRouter();
  const v = useDC(MainLogic, props);
  const track = useApplyTracking();
  return (
    <MainView
      v={{
        ...v,
        latest: track(v.latest),
        reviewedLine: props.reviewedLine,
        checkoutHref: `/checkout?period=${v.monthly ? "monthly" : "pass"}`,
        submitSearch: (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const qs = new URLSearchParams();
          const q = String(fd.get("q") || "").trim();
          const country = String(fd.get("country") || "");
          const city = String(fd.get("city") || "").trim();
          if (q) qs.set("q", q);
          if (country && country !== "All countries") qs.set("country", country);
          if (city) qs.set("city", city);
          router.push(`/jobs${qs.toString() ? `?${qs}` : ""}`);
        },
      }}
    />
  );
}
