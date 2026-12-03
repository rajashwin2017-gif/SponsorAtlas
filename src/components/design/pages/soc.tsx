"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDC } from "@/components/design/dc-runtime";
import { SocCodesLogic } from "@/components/design/logic/SocCodes";
import { SocCodesView } from "@/components/design/views/SocCodes";
import { SOC_CODES } from "@/lib/soc-data";
import { formatGBP } from "@/lib/utils";

function rates(code: string) {
  const c = SOC_CODES.find((x) => x.socCode === code);
  if (!c) return "";
  return c.nationalPayScale
    ? " · going rate set by the national pay scale"
    : ` · going rate ${formatGBP(c.goingRate2026)}, lower rate ${formatGBP(c.lowerRate2026)}${c.isOnIsl ? " · on the Immigration Salary List" : ""}`;
}

export function SocCodesPage() {
  const base = useDC(SocCodesLogic);
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const needle = q.trim().toLowerCase();

  const codes = useMemo(() => {
    if (!needle) {
      return (base.codes ?? []).map((c: any) => ({
        ...c,
        examplesLabel: "Example jobs: ",
        examples: c.examples + rates(c.code),
        href: `/jobs?q=${encodeURIComponent(c.title.split(" ")[0])}`,
      }));
    }
    return SOC_CODES.filter(
      (x) => x.socCode.includes(needle) || x.occupationTitle.toLowerCase().includes(needle) || (x.description ?? "").toLowerCase().includes(needle)
    )
      .slice(0, 20)
      .map((x) => ({
        code: x.socCode,
        title: x.occupationTitle,
        examplesLabel: "",
        examples: `${x.skillLevel}${rates(x.socCode)}${x.description ? ` · ${x.description}` : ""}`,
        href: `/jobs?q=${encodeURIComponent(x.occupationTitle.split(/[ ,]/)[0])}`,
      }));
  }, [needle, base.codes]);

  return (
    <SocCodesView
      v={{
        q,
        onQ: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
        submit: (e: React.FormEvent) => e.preventDefault(),
        listTitle: needle ? `${codes.length} matching ${codes.length === 1 ? "code" : "codes"}` : "Popular codes",
        codes,
        empty: needle && codes.length === 0,
      }}
    />
  );
}
