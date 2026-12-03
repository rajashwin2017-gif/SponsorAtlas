"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Banknote, CheckCircle2, XCircle, Calculator, BadgeCheck, Building2, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SOC_CODES, SOC_DATA_SOURCES } from "@/lib/soc-data";
import { formatGBP, cn } from "@/lib/utils";
import type { SocCode } from "@/lib/types";

const POPULAR = ["2134", "2136", "2231", "2122", "2421", "6131"];

export function SocClient() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [selected, setSelected] = useState<SocCode | null>(() => {
    const initial = params.get("q");
    return initial ? SOC_CODES.find((s) => s.socCode === initial) ?? null : null;
  });
  const [salary, setSalary] = useState("");

  const matches = useMemo(() => {
    const needle = q.toLowerCase().trim();
    if (!needle) return [];
    return SOC_CODES.filter(
      (s) =>
        s.socCode.includes(needle) ||
        s.occupationTitle.toLowerCase().includes(needle) ||
        s.industryCategory.toLowerCase().includes(needle)
    ).slice(0, 8);
  }, [q]);

  const salaryNum = Number(salary) || 0;
  const eligible = selected ? salaryNum >= selected.lowerRate2026 : null;
  const meetsGoingRate = selected ? salaryNum >= selected.goingRate2026 : null;

  return (
    <div className="bg-sand-50">
      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-[18px] px-4 py-16 sm:px-6">
          <span className="text-[13px] font-bold tracking-[0.08em] text-[#FF8A82]">SOC CODES</span>
          <h1 className="font-display text-[clamp(36px,5vw,48px)] font-extrabold leading-[1.06]">UK SOC codes</h1>
          <p className="font-bold text-[#FF8A82]">Find the occupation code for your job</p>
          <p className="max-w-[700px] text-lg text-[#D4D4D4]">
            SOC codes are UK job occupation codes. Employers use them when they sponsor you, and they affect
            which jobs can be sponsored and the salary that applies.
          </p>

          {/* Search */}
          <div className="relative mt-2">
            <form
              role="search"
              aria-label="Search SOC codes"
              onSubmit={(e) => {
                e.preventDefault();
                if (matches[0]) { setSelected(matches[0]); setQ(""); }
              }}
              className="flex flex-wrap gap-2.5 rounded-[14px] bg-white p-2"
            >
              <label htmlFor="soc-search" className="sr-only">Job title or SOC code</label>
              <input
                id="soc-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Job title or code, e.g. software developer or 2134"
                autoComplete="off"
                className="min-h-[52px] min-w-0 flex-[1_1_260px] border-0 bg-transparent px-3.5 text-[17px] text-ink outline-none placeholder:text-[#8A8580]"
              />
              <button
                type="submit"
                className="inline-flex flex-[0_1_auto] items-center gap-3 rounded-[10px] bg-red-600 py-2 pl-5 pr-2 font-bold text-white transition-colors hover:bg-red-700"
              >
                Search
                <span className="flex size-9 items-center justify-center rounded-lg bg-white/[0.18]" aria-hidden>
                  <Search className="size-4" />
                </span>
              </button>
            </form>
            {matches.length > 0 && (
              <ul className="absolute z-20 mt-2 max-h-80 w-full overflow-y-auto rounded-xl border border-sand-300 bg-white text-ink shadow-2xl">
                {matches.map((s) => (
                  <li key={s.socCode}>
                    <button
                      onClick={() => { setSelected(s); setQ(""); }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-sand-100"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{s.occupationTitle}</p>
                        <p className="font-mono text-xs text-[#5A5A5A]">SOC {s.socCode} · {s.industryCategory}</p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold tabular text-red-700">
                        {s.nationalPayScale ? "Pay scale" : formatGBP(s.goingRate2026)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1000px] flex-col gap-[18px] px-4 pb-[72px] pt-10 sm:px-6">
      {/* Result card */}
      {selected ? (
        <div className="overflow-hidden rounded-2xl border border-sand-300 bg-white animate-fade-up">
          <div className="border-b border-border bg-surface/50 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan" className="font-mono">SOC {selected.socCode}</Badge>
              <Badge variant="outline">{selected.skillLevel}</Badge>
              <Badge variant="default">{selected.industryCategory}</Badge>
              {selected.isOnIsl && <Badge variant="emerald"><BadgeCheck className="size-3.5" /> Immigration Salary List</Badge>}
              {selected.nationalPayScale && <Badge variant="amber"><Building2 className="size-3.5" /> National pay scale</Badge>}
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold">{selected.occupationTitle}</h2>
            {selected.description && <p className="mt-2 text-sm text-muted-foreground">{selected.description}</p>}
          </div>

          {selected.nationalPayScale ? (
            <div className="border-b border-border p-6">
              <p className="eyebrow">Going rate</p>
              <p className="mt-1 font-heading text-2xl font-bold">National pay scale</p>
              <p className="mt-2 max-w-prose text-sm text-muted-foreground">
                This is a healthcare or education role, so the salary is set by the relevant national pay
                scale (e.g. NHS Agenda for Change, or teacher pay scales) and varies by pay band and UK
                region — there is no single going-rate figure. Check the band that applies to your role on{" "}
                <a href={SOC_DATA_SOURCES.healthEduUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium text-red-600 underline decoration-dotted underline-offset-2 hover:text-red-700">
                  gov.uk <ExternalLink className="size-3" />
                </a>.
              </p>
            </div>
          ) : (
            <div className="grid gap-px bg-border sm:grid-cols-2">
              <div className="bg-card p-6">
                <p className="eyebrow">Standard going rate</p>
                <p className="mt-1 font-heading text-3xl font-bold gradient-text tabular">{formatGBP(selected.goingRate2026)}</p>
                <p className="mt-1 text-xs text-muted-foreground">Standard threshold for experienced workers (37.5h week)</p>
              </div>
              <div className="bg-card p-6">
                <p className="eyebrow">Lower going rate</p>
                <p className="mt-1 font-heading text-3xl font-bold tabular text-zinc-700">{formatGBP(selected.lowerRate2026)}</p>
                <p className="mt-1 text-xs text-muted-foreground">New entrant / tradeable discount rate</p>
              </div>
            </div>
          )}

          {/* Eligibility calculator — only meaningful for fixed going-rate roles */}
          <div className="border-t border-border p-6">
            {selected.nationalPayScale ? (
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <Calculator className="mt-0.5 size-4 shrink-0 text-red-600" />
                Salary eligibility for this role is set by the national pay scale, not a single going rate —
                so a simple salary check doesn&apos;t apply. Confirm the correct pay band for your grade and
                region on gov.uk.
              </p>
            ) : (
            <>
            <p className="flex items-center gap-2 font-heading text-sm font-semibold">
              <Calculator className="size-4 text-red-600" /> Am I eligible?
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="salary-input" className="mb-1 block text-xs text-muted-foreground">
                  Enter the salary you&apos;re offered (annual, GBP)
                </label>
                <div className="relative">
                  <Banknote className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="salary-input"
                    type="number"
                    min={0}
                    step={500}
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="e.g. 42000"
                    className="pl-9"
                  />
                </div>
              </div>
            </div>

            {salaryNum > 0 && (
              <div
                className={cn(
                  "mt-4 flex items-start gap-3 rounded-lg border p-4 animate-fade-up",
                  eligible
                    ? "border-red-600/30 bg-red-600/[0.06]"
                    : "border-zinc-300 bg-zinc-100"
                )}
                role="status"
              >
                {eligible ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-red-600" />
                ) : (
                  <XCircle className="mt-0.5 size-5 shrink-0 text-zinc-500" />
                )}
                <div className="text-sm">
                  {eligible ? (
                    <>
                      <p className="font-semibold text-red-600">Likely eligible on salary</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {formatGBP(salaryNum)} meets the lower rate of {formatGBP(selected.lowerRate2026)}.{" "}
                        {meetsGoingRate
                          ? "It also clears the full going rate, the strongest position."
                          : `To clear the full going rate you'd need ${formatGBP(selected.goingRate2026)}.`}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-zinc-800">Below the salary threshold</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {formatGBP(salaryNum)} is under the lower rate of {formatGBP(selected.lowerRate2026)}. You&apos;d
                        need at least {formatGBP(selected.lowerRate2026 - salaryNum)} more, or a role on the Immigration Salary List.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              Indicative only. Actual eligibility depends on the specific rules for your route, age and circumstances.
            </p>
            </>
            )}
          </div>
        </div>
      ) : (
        <>
          <h2 className="text-[22px] font-bold">Popular codes</h2>
          {POPULAR.map((code) => {
            const s = SOC_CODES.find((x) => x.socCode === code);
            if (!s) return null;
            return (
              <article
                key={code}
                className="flex flex-wrap items-center gap-x-6 gap-y-3.5 rounded-[14px] border border-sand-300 bg-white px-6 py-[22px]"
              >
                <span className="min-w-[90px] font-display text-[28px] font-extrabold text-red-600">{s.socCode}</span>
                <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-1">
                  <h3 className="text-lg font-bold">{s.occupationTitle}</h3>
                  <p className="text-[15px] text-[#3D3D3D]">
                    {s.nationalPayScale
                      ? "Going rate: national pay scale"
                      : `Going rate ${formatGBP(s.goingRate2026)} · lower rate ${formatGBP(s.lowerRate2026)}`}
                    {s.isOnIsl ? " · on the Immigration Salary List" : ""}
                  </p>
                  <p className="text-sm text-[#5A5A5A]">
                    Eligibility and salary rules: always check the current Skilled Worker guidance on GOV.UK before applying.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => { setSelected(s); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="py-2.5 font-bold text-red-700 hover:text-red-800"
                >
                  Check salary →
                </button>
              </article>
            );
          })}
        </>
      )}

      <p className="text-sm text-[#5A5A5A]">
        Official figures from{" "}
        <a href={SOC_DATA_SOURCES.goingRatesUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-semibold text-red-700 underline underline-offset-2">
          GOV.UK Appendix Skilled Worker going rates <ExternalLink className="size-3" />
        </a>{" "}
        (updated {SOC_DATA_SOURCES.goingRatesUpdated}) and the{" "}
        <a href={SOC_DATA_SOURCES.islUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-700 underline underline-offset-2">
          Immigration Salary List
        </a>{" "}
        ({SOC_DATA_SOURCES.islUpdated}).
      </p>
      <p className="rounded-[10px] bg-sand-200 px-4 py-3.5 text-sm text-[#5A5A5A]">
        We don&apos;t decide which code applies to you. Your employer chooses the code, and rules can depend on your
        circumstances. For personal advice,{" "}
        <a href="https://www.gov.uk/find-an-immigration-adviser" target="_blank" rel="noopener noreferrer" className="font-semibold text-red-700 underline underline-offset-2">
          find a regulated immigration adviser
        </a>{" "}
        (in the UK, advisers are regulated by the Immigration Advice Authority (IAA), formerly OISC).
      </p>
      </div>
    </div>
  );
}
