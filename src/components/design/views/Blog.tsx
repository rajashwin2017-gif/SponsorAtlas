/* eslint-disable */
// Generated from the design board Blog.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function BlogView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
          {" "}
          <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
              {"FEATURED GUIDE"}
            </span>
            {" "}
            <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "46px", lineHeight: "1.08", letterSpacing: "-0.02em" }}>
              {"How to spot a fake UK sponsorship job offer"}
            </h1>
            {" "}
            <p style={{ margin: "0", fontSize: "18px", color: "#D4D4D4" }}>
              {"The warning signs to look for before you share documents or pay anything, and how to check an offer properly."}
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#BDBDBD" }}>
              {"The Sponsor Finder team \u00b7 9 Nov 2026 \u00b7 6 min read"}
            </p>
            {" "}
            <Link href="/blog/how-to-spot-a-fake-uk-sponsorship-job-offer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "14px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "8px 8px 8px 20px", borderRadius: "12px", boxShadow: "0 10px 28px rgba(205,44,36,0.35)" }}>
              {"Read the guide "}
              <span style={{ width: "38px", height: "38px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {"\u2192"}
              </span>
            </Link>
            {" "}
          </div>
          {" "}
          <div aria-hidden="true" style={{ flex: "1 1 420px", minWidth: "0", aspectRatio: "16 / 10", borderRadius: "18px", background: "#CD2C24", position: "relative", overflow: "hidden", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "10px" }}>
            <svg width="260" height="260" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-30px", top: "-30px", opacity: "0.3" }}>
              <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
              <path d="M12 8v4M12 15.5v.5" />
            </svg>
            <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "72px", lineHeight: "1", color: "#FFFFFF" }}>
              {"5"}
            </span>
            <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px", lineHeight: "1.15", color: "#FFFFFF", maxWidth: "70%" }}>
              {"warning signs of a fake job offer"}
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 72px", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", alignItems: "center" }}>
          {" "}
          <p style={{ margin: "0", color: "#5A5A5A", fontSize: "15px" }}>
            {"Guides on avoiding scams, sponsorship basics and job search. Topic filters arrive with the live site."}
          </p>
          {" "}
          <label style={{ display: "flex", alignItems: "center", gap: "8px", border: "1px solid #C9C4BE", borderRadius: "10px", padding: "0 12px", minHeight: "44px" }}>
            <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
              {"Search articles"}
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5A5A5A" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="text" placeholder="Search articles" style={{ border: "0", fontSize: "15px", minWidth: "200px" }} />
          </label>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px 24px" }}>
          {" "}
          {(v.posts || []).map((p: any, p_i: number) => (
            <Fragment key={p_i}>
              {" "}
              <Link href={p.href} style={{ textDecoration: "none", color: "#141414", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                {p.scam ? (
                  <>
                    <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#CD2C24", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "22px", boxSizing: "border-box" }}>
                      <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em", color: "#FFFFFF", opacity: "0.8" }}>
                        {"AVOIDING SCAMS"}
                      </span>
                      <svg aria-hidden="true" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-10px", bottom: "-14px", opacity: "0.35" }}>
                        <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                        <path d="M12 8v4M12 15.5v.5" />
                      </svg>
                      <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "24px", lineHeight: "1.15", color: "#FFFFFF", maxWidth: "75%" }}>
                        {p.short}
                      </span>
                    </div>
                  </>
                ) : null}
                {p.basic ? (
                  <>
                    <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#141414", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "22px", boxSizing: "border-box" }}>
                      <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em", color: "#FFFFFF", opacity: "0.8" }}>
                        {"SPONSORSHIP BASICS"}
                      </span>
                      <svg aria-hidden="true" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-10px", bottom: "-14px", opacity: "0.35" }}>
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M8 8h8M8 12h8M8 16h5" />
                      </svg>
                      <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "24px", lineHeight: "1.15", color: "#FFFFFF", maxWidth: "75%" }}>
                        {p.short}
                      </span>
                    </div>
                  </>
                ) : null}
                {p.tip ? (
                  <>
                    <div style={{ aspectRatio: "16 / 10", borderRadius: "14px", background: "#F1EEEA", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "22px", boxSizing: "border-box" }}>
                      <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em", color: "#141414", opacity: "0.8" }}>
                        {"JOB SEARCH TIPS"}
                      </span>
                      <svg aria-hidden="true" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-10px", bottom: "-14px", opacity: "0.35" }}>
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="M20 20l-4.2-4.2" />
                      </svg>
                      <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "24px", lineHeight: "1.15", color: "#141414", maxWidth: "75%" }}>
                        {p.short}
                      </span>
                    </div>
                  </>
                ) : null}
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", color: "#CD2C24" }}>
                  {p.cat}
                </span>
                {" "}
                <span style={{ fontSize: "20px", fontWeight: "700", lineHeight: "1.3" }}>
                  {p.title}
                </span>
                {" "}
                <span style={{ fontSize: "15px", color: "#3D3D3D" }}>
                  {p.blurb}
                </span>
                {" "}
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"9 Nov 2026 \u00b7 "}{p.mins}{" min read"}
                </span>
                {" "}
              </Link>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <section style={{ marginTop: "20px", background: "#FAF8F6", border: "1px solid #E8E5E1", borderRadius: "18px", padding: "36px", display: "flex", flexWrap: "wrap", gap: "20px 32px", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <div style={{ flex: "1 1 380px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px" }}>
              {"Get new guides by email"}
            </h2>
            <p style={{ margin: "6px 0 0", color: "#3D3D3D" }}>
              {"One short email a month. Unsubscribe anytime."}
            </p>
          </div>
          {" "}
          <form aria-label="Subscribe" style={{ flex: "1 1 380px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {" "}
            <label htmlFor="nl" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
              {"Email address"}
            </label>
            {" "}
            <input id="nl" type="email" placeholder="Your email address" style={{ flex: "1 1 220px", border: "1px solid #C9C4BE", borderRadius: "10px", padding: "12px 14px", fontSize: "16px", minHeight: "50px", boxSizing: "border-box" }} />
            {" "}
            <button type="button" disabled style={{ background: "#8A8580", color: "#FFFFFF", border: "0", fontWeight: "700", padding: "14px 22px", borderRadius: "10px" }}>
              {"Subscribe (coming soon)"}
            </button>
            <p style={{ margin: "0", flexBasis: "100%", fontSize: "13px", color: "#5A5A5A" }}>
              {"Sign-up opens at launch, with a clear consent box and an unsubscribe link in every email."}
            </p>
            {" "}
          </form>
          {" "}
        </section>
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
