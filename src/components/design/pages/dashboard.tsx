"use client";

// My account — markup and inline styles from the design's Dashboard board,
// driven by the signed-in user's tracked jobs, job alerts and plan.

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCurrency } from "@/components/design/currency";

type Tracked = {
  id: string;
  title: string;
  employer: string;
  place: string;
  url: string | null;
  stage: string;
  applyClickedAt: string | null;
};
type Alert = { id: string; keywords: string; place: string | null; frequency: string };
type Sub = {
  tier: string;
  status: string;
  plan: string | null;
  interval: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  hasBillingAccount: boolean;
};

const COLS = [
  { key: "saved", name: "Saved" },
  { key: "applied", name: "Applied" },
  { key: "interview", name: "Interview" },
  { key: "offer", name: "Offer" },
  { key: "closed", name: "Closed" },
];

const fmt = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

const navLink = { textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" } as const;
const card = { background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" } as const;
const field = { border: "1px solid #C9C4BE", borderRadius: "8px", padding: "10px 12px", fontSize: "15px", minHeight: "42px", boxSizing: "border-box", width: "100%" } as const;

export function DashboardPage() {
  const { data: session } = useSession();
  const [cur] = useCurrency();
  const [jobs, setJobs] = useState<Tracked[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [sub, setSub] = useState<Sub | null>(null);
  const [board, setBoard] = useState<any[]>([]);
  const [dragId, setDragId] = useState<string | null>(null);
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [alertError, setAlertError] = useState<string | null>(null);
  const [portalBusy, setPortalBusy] = useState(false);

  const load = useCallback(async () => {
    const [j, a, s] = await Promise.all([
      fetch("/api/user/tracked-jobs").then((r) => (r.ok ? r.json() : { jobs: [] })).catch(() => ({ jobs: [] })),
      fetch("/api/user/job-alerts").then((r) => (r.ok ? r.json() : { alerts: [] })).catch(() => ({ alerts: [] })),
      fetch("/api/user/subscription").then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    setJobs(j.jobs ?? []);
    setAlerts(a.alerts ?? []);
    setSub(s);
    fetch("/api/jobs/board").then((r) => (r.ok ? r.json() : { jobs: [] })).then((d) => setBoard(d.jobs ?? [])).catch(() => {});
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  async function moveTo(id: string, stage: string) {
    setJobs((js) => js.map((x) => (x.id === id ? { ...x, stage } : x)));
    await fetch("/api/user/tracked-jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stage }),
    }).catch(() => null);
  }

  async function answerPrompt(id: string, applied: boolean) {
    setJobs((js) => js.map((x) => (x.id === id ? { ...x, applyClickedAt: null, stage: applied ? "applied" : x.stage } : x)));
    await fetch("/api/user/tracked-jobs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, dismissPrompt: true, ...(applied ? { stage: "applied" } : {}) }),
    }).catch(() => null);
  }

  async function addAlert(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAlertError(null);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/user/job-alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keywords: fd.get("keywords"), place: fd.get("place") || undefined, frequency: fd.get("frequency") }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setAlertError(data.error ?? "Couldn't save the alert.");
    setAlerts((a) => [data.alert, ...a]);
    setShowAlertForm(false);
  }

  async function removeAlert(id: string) {
    setAlerts((a) => a.filter((x) => x.id !== id));
    await fetch(`/api/user/job-alerts?id=${id}`, { method: "DELETE" }).catch(() => null);
  }

  async function openPortal() {
    setPortalBusy(true);
    const res = await fetch("/api/stripe/portal", { method: "POST" }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (data.url) window.location.href = data.url;
    else setPortalBusy(false);
  }

  const prompt = useMemo(
    () =>
      jobs
        .filter((j) => j.stage === "saved" && j.applyClickedAt)
        .sort((a, b) => (b.applyClickedAt! > a.applyClickedAt! ? 1 : -1))[0],
    [jobs]
  );
  const daysAgo = prompt?.applyClickedAt
    ? Math.max(0, Math.floor((Date.now() - new Date(prompt.applyClickedAt).getTime()) / 86_400_000))
    : 0;

  const matches = useMemo(() => {
    const words = alerts.map((a) => a.keywords.toLowerCase());
    if (!words.length) return 0;
    return board.filter((x) => {
      const hay = [x[1], x[2], x[3], x[6]].join(" ").toLowerCase();
      return words.some((w) => hay.includes(w));
    }).length;
  }, [alerts, board]);
  const name = session?.user?.name ? `, ${session.user.name.split(" ")[0]}` : "";
  const isPaid = sub && (sub.tier === "pro" || sub.tier === "pro_plus");
  const isPass = sub?.interval === "pass";
  const planName = sub?.tier === "pro_plus" ? "Pro Plus" : isPaid ? "Pro" : "Free";

  return (
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "32px 24px 72px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
        <nav aria-label="Account" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "4px", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "12px" }}>
          <Link href="/dashboard" aria-current="page" style={{ textDecoration: "none", color: "#FFFFFF", background: "#141414", fontWeight: "700", padding: "12px 14px", borderRadius: "8px" }}>
            Overview
          </Link>
          <a href="#apps" style={navLink}>Saved jobs</a>
          <a href="#apps" style={navLink}>My applications</a>
          <a href="#alerts" style={navLink}>Job alerts</a>
          <a href="#checks" style={navLink}>My checks</a>
          <a href="#billing" style={navLink}>Account and billing</a>
        </nav>

        <main style={{ flex: "999 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
            <div>
              <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "34px" }}>
                Welcome back{name}
              </h1>
              <p style={{ margin: "4px 0 0", color: "#3D3D3D" }}>
                {alerts.length ? (
                  <>
                    There {matches === 1 ? "is" : "are"} <strong>{matches} open {matches === 1 ? "job" : "jobs"}</strong> matching your alerts.
                  </>
                ) : (
                  "Set a job alert to keep track of new jobs that match you."
                )}
              </p>
            </div>
            <Link href="/jobs" style={{ display: "inline-flex", alignItems: "center", gap: "12px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "7px 7px 7px 18px", borderRadius: "10px" }}>
              {alerts.length ? "See jobs " : "Find jobs "}
              <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>→</span>
            </Link>
          </div>

          <section id="apps" aria-labelledby="ah" style={{ ...card, gap: "16px", padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <h2 id="ah" style={{ margin: "0", fontSize: "20px" }}>My applications</h2>
              <span style={{ fontSize: "14px", color: "#5A5A5A" }}>Drag a job to update its stage</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
              {COLS.map((col) => {
                const items = jobs.filter((j) => j.stage === col.key);
                return (
                  <div
                    key={col.key}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => dragId && moveTo(dragId, col.key)}
                    style={{ background: "#FAF8F6", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px", minHeight: "160px" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "700" }}>
                      <span>{col.name}</span>
                      <span style={{ color: "#5A5A5A" }}>{items.length}</span>
                    </div>
                    {items.map((it) => (
                      <a
                        key={it.id}
                        href={it.url ?? "/jobs"}
                        target={it.url ? "_blank" : undefined}
                        rel="noopener"
                        draggable
                        onDragStart={() => setDragId(it.id)}
                        onDragEnd={() => setDragId(null)}
                        style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px", cursor: "grab" }}
                      >
                        <span style={{ fontWeight: "700", fontSize: "14px" }}>{it.title}</span>
                        <span style={{ fontSize: "13px", color: "#5A5A5A" }}>{[it.employer, it.place].filter(Boolean).join(" · ")}</span>
                      </a>
                    ))}
                  </div>
                );
              })}
            </div>
            {jobs.length === 0 ? (
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D", background: "#F4F1ED", borderRadius: "10px", padding: "12px 16px" }}>
                When you click Apply on a job, it appears here so you can track it from Saved through to Offer.
              </p>
            ) : null}
            {prompt ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "space-between", background: "#FFF1D6", borderRadius: "10px", padding: "12px 16px" }}>
                <p style={{ margin: "0", fontSize: "15px", color: "#5C3B00" }}>
                  You clicked Apply on <strong>{prompt.title}</strong>{" "}
                  {daysAgo === 0 ? "today" : daysAgo === 1 ? "yesterday" : `${daysAgo} days ago`}. Did you submit an application?
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button type="button" onClick={() => answerPrompt(prompt.id, true)} style={{ border: "0", background: "#141414", color: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "700", cursor: "pointer" }}>
                    Yes, I applied
                  </button>
                  <button type="button" onClick={() => answerPrompt(prompt.id, false)} style={{ border: "1px solid #C9A869", background: "transparent", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    Not yet
                  </button>
                </div>
              </div>
            ) : null}
          </section>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            <section id="alerts" aria-labelledby="alh" style={{ ...card, flex: "1 1 340px", minWidth: "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 id="alh" style={{ margin: "0", fontSize: "20px" }}>Job alerts</h2>
                <button type="button" onClick={() => setShowAlertForm((s) => !s)} style={{ border: "0", background: "transparent", color: "#B3241D", fontWeight: "600", fontSize: "14px", cursor: "pointer", padding: "0" }}>
                  {showAlertForm ? "Cancel" : "+ New alert"}
                </button>
              </div>
              {showAlertForm ? (
                <form onSubmit={addAlert} style={{ display: "flex", flexDirection: "column", gap: "10px", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px" }}>
                  <input name="keywords" required placeholder="Job title or keyword, e.g. nurse" style={field} />
                  <input name="place" placeholder="Country or city (optional)" style={field} />
                  <select name="frequency" defaultValue="weekly" style={{ ...field, background: "#FFFFFF" }}>
                    <option value="daily">Daily email</option>
                    <option value="weekly">Weekly email</option>
                  </select>
                  {alertError ? <p style={{ margin: "0", fontSize: "14px", color: "#8E1C17" }}>{alertError}</p> : null}
                  <button type="submit" style={{ border: "0", background: "#141414", color: "#FFFFFF", borderRadius: "8px", minHeight: "40px", fontWeight: "700", cursor: "pointer" }}>
                    Save alert
                  </button>
                </form>
              ) : null}
              {alerts.length === 0 && !showAlertForm ? (
                <p style={{ margin: "0", fontSize: "15px", color: "#5A5A5A" }}>No alerts yet.</p>
              ) : null}
              {alerts.map((a) => (
                <div key={a.id} style={{ border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px", display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
                  <div>
                    <p style={{ margin: "0", fontWeight: "700" }}>{[a.keywords, a.place].filter(Boolean).join(" · ")}</p>
                    <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                      Visa support stated · {a.frequency === "daily" ? "Daily" : "Weekly"} email
                    </p>
                  </div>
                  <button type="button" onClick={() => removeAlert(a.id)} style={{ border: "0", background: "transparent", fontSize: "13px", color: "#5A5A5A", cursor: "pointer", textDecoration: "underline" }}>
                    Delete
                  </button>
                </div>
              ))}
            </section>

            <section id="checks" aria-labelledby="ch" style={{ ...card, flex: "1 1 340px", minWidth: "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 id="ch" style={{ margin: "0", fontSize: "20px" }}>My checks</h2>
                <Link href="/checks" style={{ fontWeight: "600", fontSize: "14px" }}>+ New check</Link>
              </div>
              <p style={{ margin: "0", fontSize: "15px", color: "#5A5A5A" }}>
                No checks yet. Job and offer checks open soon –{" "}
                <Link href="/checks/report">see an example report</Link>.
              </p>
            </section>
          </div>

          <section id="billing" aria-labelledby="bh" style={{ background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h2 id="bh" style={{ margin: "0", fontSize: "13px", letterSpacing: "0.08em", color: "#BDBDBD" }}>YOUR PLAN</h2>
              <p style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "700" }}>
                {planName}
                {isPaid ? (isPass ? " · 3-month pass" : sub?.interval === "year" ? " · yearly" : " · monthly") : " · no card needed"}
              </p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", color: "#CFCFCF" }}>
                {!isPaid
                  ? "Upgrade for employer sponsorship history and score breakdowns."
                  : isPass
                  ? `Access ends on ${fmt(sub!.currentPeriodEnd)} · never renews`
                  : sub!.cancelAtPeriodEnd
                  ? `Cancelled · access until ${fmt(sub!.currentPeriodEnd)}`
                  : `Renews on ${fmt(sub!.currentPeriodEnd)} · cancel anytime`}
                {isPaid ? null : ` Prices shown in ${cur === "USD" ? "US$" : cur === "INR" ? "₹ INR" : "£ GBP"}.`}
              </p>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link href="/pricing" style={{ background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "11px 16px", borderRadius: "8px" }}>
                {isPaid ? "Change plan" : "See plans"}
              </Link>
              {sub?.hasBillingAccount ? (
                <button type="button" onClick={openPortal} disabled={portalBusy} style={{ border: "1.5px solid rgba(255,255,255,0.6)", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}>
                  {portalBusy ? "Opening…" : "Billing history and cancel"}
                </button>
              ) : null}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
