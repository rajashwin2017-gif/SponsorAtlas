import Link from "next/link";
import type { Article } from "@/lib/blog";

// Same markup and inline styles as the design's BlogPost board, driven by data.

const TILE: Record<Article["cat"], { bg: string; fg: string; icon: React.ReactNode }> = {
  "AVOIDING SCAMS": {
    bg: "#CD2C24",
    fg: "#FFFFFF",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
        <path d="M12 8v4M12 15.5v.5" />
      </>
    ),
  },
  "SPONSORSHIP BASICS": {
    bg: "#141414",
    fg: "#FFFFFF",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  "JOB SEARCH TIPS": {
    bg: "#F1EEEA",
    fg: "#141414",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4.2-4.2" />
      </>
    ),
  },
};

const H2 = { margin: "12px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" } as const;
const LIST = { margin: "0", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" } as const;

export function ArticleView({ a }: { a: Article }) {
  const t = TILE[a.cat];
  return (
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "18px", lineHeight: "1.7" }}>
      <article style={{ maxWidth: "760px", margin: "0 auto", padding: "48px 24px 72px", display: "flex", flexDirection: "column", gap: "22px" }}>
        <Link href="/blog" style={{ alignSelf: "flex-start", fontSize: "15px", fontWeight: "600" }}>
          {"← All articles"}
        </Link>
        <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#CD2C24" }}>{a.cat}</span>
        <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
          {a.title}
        </h1>
        <p style={{ margin: "0", fontSize: "15px", color: "#5A5A5A" }}>
          {`The Sponsor Finder team · ${a.date} · ${a.mins} min read · Last reviewed ${a.date}`}
        </p>
        <div aria-hidden="true" style={{ aspectRatio: "16 / 8", borderRadius: "18px", background: t.bg, position: "relative", overflow: "hidden", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "8px" }}>
          <svg width="260" height="260" viewBox="0 0 24 24" fill="none" stroke={t.fg} strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-30px", top: "-30px", opacity: "0.3" }}>
            {t.icon}
          </svg>
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "72px", lineHeight: "1", color: t.fg }}>{a.tileBig}</span>
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px", lineHeight: "1.15", color: t.fg, maxWidth: "70%" }}>{a.tileText}</span>
        </div>
        <p style={{ margin: "0", fontSize: "20px", color: "#3D3D3D" }}>{a.intro}</p>
        {a.body.map((b, i) => {
          if ("h" in b) return <h2 key={i} style={H2}>{b.h}</h2>;
          if ("p" in b) return <p key={i} style={{ margin: "0" }}>{b.p}</p>;
          if ("note" in b)
            return (
              <p key={i} style={{ margin: "0", padding: "16px 20px", background: "#FAF8F6", borderRadius: "12px", fontSize: "16px", color: "#3D3D3D" }}>
                {b.note}
              </p>
            );
          if ("ul" in b) return <ul key={i} style={LIST}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
          if ("ol" in b) return <ol key={i} style={LIST}>{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>;
          return (
            <div key={i} style={{ background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "28px", display: "flex", flexWrap: "wrap", gap: "16px 24px", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 360px" }}>
                <p style={{ margin: "0", fontWeight: "700", fontSize: "20px" }}>Want us to check it with you?</p>
                <p style={{ margin: "4px 0 0", fontSize: "16px", color: "#D4D4D4" }}>Upload the advert, offer or message and get a private report.</p>
              </div>
              <Link href="/checks" style={{ display: "inline-flex", alignItems: "center", gap: "12px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "16px", padding: "7px 7px 7px 18px", borderRadius: "10px" }}>
                {"UK job and offer checks "}
                <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>→</span>
              </Link>
            </div>
          );
        })}
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5A5A5A", borderTop: "1px solid #E8E5E1", paddingTop: "18px" }}>
          This article is general information, not immigration or legal advice. For advice about your situation, find a regulated immigration adviser.
        </p>
      </article>
    </div>
  );
}
