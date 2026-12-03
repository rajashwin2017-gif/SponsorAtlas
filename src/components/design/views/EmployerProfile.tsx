/* eslint-disable */
// Generated from the design board EmployerProfile.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function EmployerProfileView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 52px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <Link href="/search" style={{ color: "#CFCFCF", fontWeight: "600", alignSelf: "flex-start" }}>
            {"\u2190 All employers"}
          </Link>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "46px", lineHeight: "1.08", letterSpacing: "-0.02em" }}>
            {v.name}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", color: "#D4D4D4" }}>
            {v.subtitle}
            {v.website ? (
              <>
                {" \u00b7 "}
                <a href={v.website} target="_blank" rel="noopener" style={{ color: "#FFFFFF" }}>
                  {"Employer careers page \u2197"}
                </a>
              </>
            ) : null}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {" "}
            <div style={{ border: "1px solid rgba(255,255,255,0.45)", borderRadius: "10px", padding: "8px 14px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: "#CFCFCF" }}>
                {"OFFICIAL RATING"}
              </span>
              <span style={{ fontWeight: "700" }}>
                {v.rating}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid rgba(255,255,255,0.45)", borderRadius: "10px", padding: "8px 14px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: "#CFCFCF" }}>
                {"ROUTES"}
              </span>
              <span style={{ fontWeight: "700" }}>
                {v.routes}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid rgba(255,255,255,0.45)", borderRadius: "10px", padding: "8px 14px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: "#CFCFCF" }}>
                {"REGISTER CHECKED"}
              </span>
              <span style={{ fontWeight: "700" }}>
                {v.registerDate}
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <Link href={v.jobsHref} style={{ alignSelf: "flex-start", marginTop: "6px", display: "inline-flex", alignItems: "center", gap: "14px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "8px 8px 8px 22px", borderRadius: "12px", boxShadow: "0 10px 28px rgba(205,44,36,0.35)" }}>
            {v.jobsLabel}
            <span style={{ width: "38px", height: "38px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {"\u2192"}
            </span>
          </Link>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 72px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
        {" "}
        <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <section aria-labelledby="sc" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <h2 id="sc" style={{ margin: "0", fontSize: "21px" }}>
              {"Sponsorship at a glance"}
            </h2>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "12px", padding: "16px" }}>
                <dt style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Certificates of Sponsorship, 2025"}
                </dt>
                <dd style={{ margin: "2px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
                  {v.cos}
                </dd>
                <dd style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                  {v.cosNote}
                </dd>
              </div>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "12px", padding: "16px" }}>
                <dt style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Activity level"}
                </dt>
                <dd style={{ margin: "2px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
                  {v.activity}
                </dd>
                <dd style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                  {"Based on Certificates of Sponsorship assigned in 2025"}
                </dd>
              </div>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "12px", padding: "16px" }}>
                <dt style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Our tier"}
                </dt>
                <dd style={{ margin: "2px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
                  {v.tier}
                </dd>
                <dd style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                  {"The Sponsor Finder rating \u2013 not official"}
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
          </section>
          {" "}
          <section aria-labelledby="sco" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <h2 id="sco" style={{ margin: "0", fontSize: "21px" }}>
                {"Our scores"}
              </h2>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#FFFFFF", background: "#141414", padding: "4px 9px", borderRadius: "5px" }}>
                {"PRO"}
              </span>
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: "700" }}>
                    {"Strength score"}
                  </span>
                  <span style={{ fontWeight: "700" }}>
                    {v.strength}
                  </span>
                </div>
                <div style={{ height: "10px", background: "#EEEBE7", borderRadius: "5px" }}>
                  <div style={{ width: v.strengthPct, height: "10px", background: "#CD2C24", borderRadius: "5px" }} />
                </div>
                <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                  {"How established this employer's sponsorship record is. See how we calculate scores."}
                </p>
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: "700" }}>
                    {"Opportunity score"}
                  </span>
                  <span style={{ fontWeight: "700" }}>
                    {v.opportunity}
                  </span>
                </div>
                <div style={{ height: "10px", background: "#EEEBE7", borderRadius: "5px" }}>
                  <div style={{ width: v.opportunityPct, height: "10px", background: "#141414", borderRadius: "5px" }} />
                </div>
                <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                  {"How actively this employer appears to be hiring sponsored workers. See how we calculate scores."}
                </p>
              </div>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D", background: "#F4F1ED", borderRadius: "8px", padding: "12px 14px" }}>
              {"Scores are estimates to help you prioritise. They are not the chance of getting a job or a visa."}
            </p>
            {" "}
          </section>
          {" "}
          <section aria-labelledby="hist" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <h2 id="hist" style={{ margin: "0", fontSize: "21px" }}>
              {"Sponsorship history"}
            </h2>
            {" "}
            {v.isPro ? (
              <>
                <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
                  {(v.history || []).map((h: any) => (
                    <div key={h.label} style={{ border: "1px solid #E8E5E1", borderRadius: "12px", padding: "16px" }}>
                      <dt style={{ fontSize: "13px", color: "#5A5A5A" }}>{h.label}</dt>
                      <dd style={{ margin: "2px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>{h.value}</dd>
                      <dd style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>{h.note}</dd>
                    </div>
                  ))}
                </dl>
                {(v.roles || []).length ? (
                  <>
                    <p style={{ margin: "0", fontWeight: "700" }}>{"Roles this employer is likely to sponsor"}</p>
                    <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {v.roles.map((r: any) => (
                        <li key={r.code}>
                          <Link href={r.href}>{r.code}</Link>
                          {" \u2013 " + r.title + " \u00b7 going rate " + r.rate}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>{"Home Office data publishes CoS totals for 2025 only. Earlier years will appear here as they are released."}</p>
              </>
            ) : (
              <div style={{ border: "1px dashed #C9C4BE", borderRadius: "12px", padding: "32px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center", background: "#FAF8F6" }}>
              {" "}
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5A5A5A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              {" "}
              <p style={{ margin: "0", fontWeight: "700" }}>
                {"Year-by-year CoS trends and roles sponsored"}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                {"Available with Pro"}
              </p>
              {" "}
              <Link href="/pricing" style={{ marginTop: "4px", background: "#141414", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "11px 18px", borderRadius: "8px" }}>
                {"See plans"}
              </Link>
              {" "}
            </div>
            )}
            {" "}
          </section>
          {v.openJobs && v.openJobs.length ? (
            <section id="open-jobs" aria-labelledby="oj" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px", scrollMarginTop: "24px" }}>
              <h2 id="oj" style={{ margin: "0", fontSize: "21px" }}>
                {"Open jobs on the employer's careers page"}
              </h2>
              <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column" }}>
                {v.openJobs.map((j: any) => (
                  <li key={j.id} style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #EEEBE7", padding: "14px 0" }}>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong>{j.title}</strong>
                      <span style={{ fontSize: "14px", color: "#5A5A5A" }}>{j.meta}</span>
                    </span>
                    <a href={j.url} target="_blank" rel="noopener" style={{ fontWeight: "700" }}>
                      {"Apply on original website \u2197"}
                    </a>
                  </li>
                ))}
              </ul>
              <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A", background: "#F4F1ED", borderRadius: "8px", padding: "12px 14px" }}>
                {"These adverts don't say whether the role is sponsored. A licence means the employer can sponsor \u2013 confirm with them before you apply."}
              </p>
            </section>
          ) : null}
          {" "}
        </div>
        {" "}
        <aside style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "17px" }}>
              {"Register entry"}
            </h2>
            {" "}
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px" }}>
              {" "}
              <div>
                <dt style={{ color: "#5A5A5A", fontSize: "13px" }}>
                  {"Organisation name"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  {v.name}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ color: "#5A5A5A", fontSize: "13px" }}>
                  {"Town / county"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  {v.townCounty}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ color: "#5A5A5A", fontSize: "13px" }}>
                  {"Type and rating"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  {v.typeRating}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ color: "#5A5A5A", fontSize: "13px" }}>
                  {"Routes"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  {v.routesFull}
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
            <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#5A5A5A" }}>
              {"Source: Home Office Register of Licensed Sponsors, as at " + v.registerDate}
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "17px" }}>
              {"Been contacted about a job here?"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#D4D4D4" }}>
              {"Check the offer or recruiter before you share details or pay anything."}
            </p>
            {" "}
            <Link href="/checks" style={{ alignSelf: "flex-start", background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "11px 16px", borderRadius: "8px" }}>
              {"UK job and offer checks"}
            </Link>
            {" "}
          </div>
          {" "}
          <Link href="/report-scam" style={{ fontSize: "14px", fontWeight: "600", color: "#3D3D3D" }}>
            {"\u2691 Report incorrect information"}
          </Link>
          {" "}
        </aside>
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
