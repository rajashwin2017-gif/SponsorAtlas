import Link from "next/link";

// Markup and styles taken from the design's Legal* boards; the body text is
// supplied by each page so the current, reviewed wording is kept.

const NAV = [
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/refunds", label: "Refunds and cancellation" },
  { href: "/report-scam", label: "Report a job or scam" },
];

export function LegalLayout({
  eyebrow = "LEGAL",
  title,
  intro,
  updated,
  current,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  updated: string;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.6" }}>
      <section style={{ background: "#F5F2EE", borderBottom: "1px solid #E8E5E1" }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "56px 24px 40px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#B3241D" }}>{eyebrow}</span>
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>
            {title}
          </h1>
          <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "680px" }}>{intro}</p>
          <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>Last updated {updated}</p>
        </div>
      </section>
      <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "40px 24px 72px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-start" }}>
        <nav className="tsf-legalnav" aria-label="Legal and safety" style={{ display: "flex", flexDirection: "column", gap: "4px", alignSelf: "flex-start", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "10px" }}>
          {NAV.map((n) =>
            n.href === current ? (
              <Link key={n.href} href={n.href} aria-current="page" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", background: "#141414", color: "#FFFFFF", fontWeight: "700", textDecoration: "none" }}>
                {n.label}
              </Link>
            ) : (
              <Link key={n.href} href={n.href} style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
                {n.label}
              </Link>
            )
          )}
        </nav>
        <article style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px", maxWidth: "760px" }}>
          {children}
        </article>
      </main>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
        {title}
      </h2>
      <div className="dc-legal-body">{children}</div>
    </section>
  );
}

/** The sand / red call-out boxes used in the legal boards. */
export function LegalCallout({ title, tone = "sand", children }: { title: string; tone?: "sand" | "red"; children: React.ReactNode }) {
  const box =
    tone === "red"
      ? { background: "#FFF6F5", border: "1px solid #F3C9C5" }
      : { background: "#F5F2EE", border: "1px solid #E8E5E1" };
  return (
    <div style={{ ...box, borderRadius: "12px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
      <strong style={{ fontSize: "16px" }}>{title}</strong>
      <div className="dc-legal-body">{children}</div>
    </div>
  );
}
