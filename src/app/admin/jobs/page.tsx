"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ExternalLink, Plus, RefreshCw, Eye, EyeOff, Pencil, Trash2, CheckCircle2, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BackToModules } from "@/components/admin/back-to-modules";
import { cn } from "@/lib/utils";

type Job = {
  id: string;
  countryCode: string;
  title: string;
  employer: string;
  place: string;
  routeLabel: string;
  pay: string;
  requirements: string;
  source: string;
  closesLabel: string;
  closesAt: string | null;
  label: "s" | "r" | "u";
  noteHead: string;
  note: string;
  applyUrl: string;
  publishedLabel: string;
  category: string | null;
  overseas: string | null;
  wording: string | null;
  inUkNote: string | null;
  active: boolean;
  reviewedAt: string;
};

const CATEGORIES = [
  ["", "Work it out from the employer"],
  ["teaching", "Teaching and education"],
  ["it", "IT and technology"],
  ["office", "Office and administration"],
  ["nurse", "Healthcare and therapy"],
  ["carer", "Care work"],
  ["chef", "Chefs and kitchen"],
  ["hotel", "Hospitality and hotels"],
  ["housekeeping", "Housekeeping and cleaning"],
  ["farming", "Farming and seasonal work"],
  ["construction", "Construction"],
  ["trades", "Skilled trades"],
  ["maintenance", "Maintenance"],
  ["factory", "Factory and production"],
  ["warehouse", "Warehouse and logistics"],
  ["driver", "Driving"],
] as const;

const COUNTRIES = "UK IE CA AU DE AE EE JP SG NZ PL RO HR CZ DK FI MT SK SI QA SA KW OM BH".split(" ");
const LABELS = { s: "Visa support stated", r: "Restricted eligibility", u: "Visa support not stated" } as const;
const STALE_DAYS = 7;

type Tab = "live" | "review" | "closed" | "hidden";

const dayMs = 86_400_000;
const today = () => new Date(new Date().toISOString().slice(0, 10));
const isClosed = (j: Job) => Boolean(j.closesAt && new Date(j.closesAt) < today());
const isStale = (j: Job) => Date.now() - new Date(j.reviewedAt).getTime() > STALE_DAYS * dayMs;
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const EMPTY: Omit<Job, "id" | "reviewedAt" | "closesLabel"> = {
  countryCode: "UK",
  title: "",
  employer: "",
  place: "",
  routeLabel: "UK · SKILLED WORKER VISA – SPONSORSHIP STATED",
  pay: "",
  requirements: "",
  source: "Employer careers site",
  closesAt: null,
  label: "s",
  noteHead: "Visa:",
  note: "",
  applyUrl: "",
  publishedLabel: "",
  category: "",
  overseas: "Accepted – sponsorship stated",
  wording: "",
  inUkNote: "",
  active: true,
};

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("live");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Partial<Job> | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoadError(null);
    const res = await fetch("/api/admin/jobs").catch(() => null);
    if (!res || !res.ok) {
      setLoadError(
        res?.status === 500
          ? "The job listings table doesn't exist yet. Run `npx prisma db push`, then reload this page."
          : "Couldn't load job listings."
      );
      setJobs([]);
      return;
    }
    const data = await res.json();
    setJobs(data.jobs ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const all = jobs ?? [];
    return {
      live: all.filter((j) => j.active && !isClosed(j)).length,
      review: all.filter((j) => j.active && !isClosed(j) && isStale(j)).length,
      closed: all.filter((j) => isClosed(j)).length,
      hidden: all.filter((j) => !j.active).length,
    };
  }, [jobs]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (jobs ?? [])
      .filter((j) =>
        tab === "live"
          ? j.active && !isClosed(j)
          : tab === "review"
          ? j.active && !isClosed(j) && isStale(j)
          : tab === "closed"
          ? isClosed(j)
          : !j.active
      )
      .filter((j) => !needle || `${j.title} ${j.employer} ${j.place}`.toLowerCase().includes(needle));
  }, [jobs, tab, q]);

  async function act(id: string, action: "review" | "hide" | "show") {
    setBusy(id + action);
    const res = await fetch(`/api/admin/jobs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    setBusy(null);
    if (res.ok) {
      const { job } = await res.json();
      setJobs((js) => (js ?? []).map((j) => (j.id === id ? job : j)));
    }
  }

  async function remove(j: Job) {
    if (!window.confirm(`Delete "${j.title}" at ${j.employer} permanently? Hiding it keeps a record instead.`)) return;
    setBusy(j.id + "delete");
    const res = await fetch(`/api/admin/jobs/${j.id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) setJobs((js) => (js ?? []).filter((x) => x.id !== j.id));
  }

  async function importCurated() {
    setBusy("import");
    const res = await fetch("/api/admin/jobs?import=curated", { method: "POST" });
    setBusy(null);
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setNotice(`Imported ${data.added} adverts from the design's curated list.`);
      load();
    } else setNotice(data.error ?? "Import failed.");
  }

  return (
    <div className="space-y-6">
      <BackToModules />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Job listings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Adverts on the public jobs board and homepage. Jobs disappear automatically after their closing date. Re-check
            adverts without one at least weekly.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load}>
            <RefreshCw className="size-4" /> Refresh
          </Button>
          <Button size="sm" onClick={() => setEditing({ ...EMPTY })} disabled={Boolean(loadError)}>
            <Plus className="size-4" /> Add job
          </Button>
        </div>
      </div>

      {loadError && <div className="rounded-lg border border-red-600/30 bg-red-600/10 p-4 text-sm text-red-800">{loadError}</div>}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3 text-sm">
          {notice}
          <button onClick={() => setNotice(null)} aria-label="Dismiss">
            <X className="size-4" />
          </button>
        </div>
      )}

      {jobs && jobs.length === 0 && !loadError && (
        <div className="surface-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="font-semibold">No listings in the database yet</p>
            <p className="text-sm text-muted-foreground">
              The board is showing the design&apos;s curated adverts as a fallback. Import them to start managing them here.
            </p>
          </div>
          <Button onClick={importCurated} disabled={busy === "import"}>
            <Download className="size-4" /> {busy === "import" ? "Importing…" : "Import curated adverts"}
          </Button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ["live", "Live", counts.live],
            ["review", `Not reviewed in ${STALE_DAYS} days`, counts.review],
            ["closed", "Closed", counts.closed],
            ["hidden", "Hidden", counts.hidden],
          ] as const
        ).map(([key, label, n]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "surface-card p-4 text-left transition-colors",
              tab === key ? "border-zinc-900 ring-1 ring-zinc-900" : "hover:bg-muted/50"
            )}
          >
            <p className="text-2xl font-bold tabular">{n}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </button>
        ))}
      </div>

      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, employer or place" className="max-w-sm" />

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Job</th>
              <th className="px-4 py-3 font-medium">Label</th>
              <th className="px-4 py-3 font-medium">Closes</th>
              <th className="px-4 py-3 font-medium">Last reviewed</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {jobs === null && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Loading…</td>
              </tr>
            )}
            {jobs !== null && shown.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Nothing here.</td>
              </tr>
            )}
            {shown.map((j) => (
              <tr key={j.id} className={cn(!j.active && "opacity-60")}>
                <td className="px-4 py-3">
                  <p className="font-semibold">{j.title}</p>
                  <p className="text-xs text-muted-foreground">
                    <span className="mr-1 rounded bg-muted px-1 font-mono">{j.countryCode}</span>
                    {j.employer} · {j.place}
                  </p>
                </td>
                <td className="px-4 py-3 text-xs">{LABELS[j.label] ?? j.label}</td>
                <td className={cn("px-4 py-3 text-xs", isClosed(j) && "text-red-700")}>{j.closesLabel}</td>
                <td className={cn("px-4 py-3 text-xs", isStale(j) && "font-semibold text-red-700")}>{fmt(j.reviewedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <a href={j.applyUrl} target="_blank" rel="noopener noreferrer" title="Open advert" className="grid size-8 place-items-center rounded-md hover:bg-muted">
                      <ExternalLink className="size-4" />
                    </a>
                    <IconBtn title="Mark reviewed today" onClick={() => act(j.id, "review")} busy={busy === j.id + "review"}>
                      <CheckCircle2 className="size-4" />
                    </IconBtn>
                    <IconBtn title="Edit" onClick={() => setEditing({ ...j })}>
                      <Pencil className="size-4" />
                    </IconBtn>
                    <IconBtn title={j.active ? "Hide from board" : "Show on board"} onClick={() => act(j.id, j.active ? "hide" : "show")} busy={busy?.startsWith(j.id)}>
                      {j.active ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </IconBtn>
                    <IconBtn title="Delete" onClick={() => remove(j)} busy={busy === j.id + "delete"}>
                      <Trash2 className="size-4" />
                    </IconBtn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <JobForm
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={(job) => {
            setJobs((js) => {
              const list = js ?? [];
              return list.some((x) => x.id === job.id) ? list.map((x) => (x.id === job.id ? job : x)) : [job, ...list];
            });
            setEditing(null);
            setTab("live");
          }}
        />
      )}
    </div>
  );
}

function IconBtn({ children, title, onClick, busy }: { children: React.ReactNode; title: string; onClick: () => void; busy?: boolean }) {
  return (
    <button type="button" title={title} aria-label={title} onClick={onClick} disabled={busy} className="grid size-8 place-items-center rounded-md hover:bg-muted disabled:opacity-40">
      {children}
    </button>
  );
}

function JobForm({ initial, onClose, onSaved }: { initial: Partial<Job>; onClose: () => void; onSaved: (j: Job) => void }) {
  const [f, setF] = useState<Partial<Job>>(initial);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const set = (k: keyof Job) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const body = {
      ...f,
      closesAt: f.closesAt ? String(f.closesAt).slice(0, 10) : "",
      category: f.category ?? "",
      overseas: f.overseas ?? "",
      wording: f.wording ?? "",
      inUkNote: f.inUkNote ?? "",
      active: f.active ?? true,
    };
    const res = await fetch(f.id ? `/api/admin/jobs/${f.id}` : "/api/admin/jobs", {
      method: f.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) return setError(data.error ?? "Couldn't save the job.");
    onSaved(data.job);
  }

  const area = "min-h-[76px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
  const sel = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <form
        onSubmit={save}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col gap-4 overflow-y-auto bg-background p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{f.id ? "Edit job" : "Add job"}</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Only list adverts that say the employer offers sponsorship or visa support. Copy details from the original advert;
          saving counts as reviewing it today.
        </p>

        <Field label="Link to the original advert">
          <Input type="url" required value={f.applyUrl ?? ""} onChange={set("applyUrl")} placeholder="https://" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Job title"><Input required value={f.title ?? ""} onChange={set("title")} /></Field>
          <Field label="Employer"><Input required value={f.employer ?? ""} onChange={set("employer")} /></Field>
          <Field label="Location"><Input required value={f.place ?? ""} onChange={set("place")} placeholder="Manchester, England" /></Field>
          <Field label="Country">
            <select className={sel} value={f.countryCode ?? "UK"} onChange={set("countryCode")}>
              {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Sector">
            <select className={sel} value={f.category ?? ""} onChange={set("category")}>
              {CATEGORIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <Field label="Closing date (leave empty if none)">
            <Input type="date" value={f.closesAt ? String(f.closesAt).slice(0, 10) : ""} onChange={set("closesAt")} />
          </Field>
        </div>
        <Field label="Visa route label (shown on the card)">
          <Input required value={f.routeLabel ?? ""} onChange={set("routeLabel")} />
        </Field>
        <Field label="Salary and contract">
          <textarea required className={area} value={f.pay ?? ""} onChange={set("pay")} placeholder="£34,000–£38,000 a year · permanent, full time" />
        </Field>
        <Field label="Requirements">
          <textarea required className={area} value={f.requirements ?? ""} onChange={set("requirements")} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Source"><Input required value={f.source ?? ""} onChange={set("source")} placeholder="Employer careers site" /></Field>
          <Field label="Date the advert was published"><Input value={f.publishedLabel ?? ""} onChange={set("publishedLabel")} placeholder="12 Nov 2026" /></Field>
          <Field label="Sponsorship label">
            <select className={sel} value={f.label ?? "s"} onChange={set("label")}>
              {Object.entries(LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <Field label="Note heading"><Input value={f.noteHead ?? "Visa:"} onChange={set("noteHead")} placeholder="Visa: / Who can apply:" /></Field>
        </div>
        <Field label="Note (explains the label)">
          <textarea required className={area} value={f.note ?? ""} onChange={set("note")} placeholder="The advert says the employer can sponsor a Skilled Worker visa. You must still meet the salary and English rules." />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Overseas applicants"><Input value={f.overseas ?? ""} onChange={set("overseas")} placeholder="Accepted – sponsorship stated" /></Field>
          <Field label="Exact sponsorship wording from the advert"><Input value={f.wording ?? ""} onChange={set("wording")} placeholder="“We can sponsor visas”" /></Field>
        </div>
        <Field label="Who can apply from inside the UK (UK jobs, optional)">
          <textarea className={area} value={f.inUkNote ?? ""} onChange={set("inUkNote")} />
        </Field>

        {error && <p className="rounded-md bg-red-600/10 p-3 text-sm text-red-800">{error}</p>}
        <div className="sticky bottom-0 flex gap-2 bg-background pt-2">
          <Button type="submit" disabled={saving}>{saving ? "Saving…" : f.id ? "Save changes" : "Add to board"}</Button>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}
