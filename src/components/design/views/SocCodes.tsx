/* eslint-disable */
// Generated from the design board SocCodes.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function SocCodesView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
            {"SOC CODES"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "48px", lineHeight: "1.06", letterSpacing: "-0.02em" }}>
            {"UK SOC codes"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontWeight: "700", color: "#B3241D" }}>
            {"Find the occupation code for your job"}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#D4D4D4", maxWidth: "700px" }}>
            {"SOC codes are UK job occupation codes. Employers use them when they sponsor you, and they affect which jobs can be sponsored and the salary that applies."}
          </p>
          {" "}
          <form aria-label="Search SOC codes" onSubmit={v.submit} style={{ display: "flex", flexWrap: "wrap", gap: "10px", background: "#FFFFFF", borderRadius: "14px", padding: "8px", marginTop: "8px" }}>
            {" "}
            <label htmlFor="soc" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
              {"Job title or SOC code"}
            </label>
            {" "}
            <input id="soc" name="q" type="search" value={v.q} onChange={v.onQ} placeholder="Job title or code, e.g. software developer or 2134" style={{ flex: "1 1 300px", border: "0", padding: "12px 14px", fontSize: "17px", minHeight: "52px", color: "#141414" }} />
            {" "}
            <button type="submit" style={{ border: "0", fontSize: "16px", cursor: "pointer", flex: "0 1 auto", display: "inline-flex", alignItems: "center", gap: "12px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "8px 8px 8px 20px", borderRadius: "10px" }}>
              {"Search "}
              <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {"\u2192"}
              </span>
            </button>
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 24px 72px", display: "flex", flexDirection: "column", gap: "18px" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "22px" }}>
          {v.listTitle}
        </h2>
        {v.empty ? (
          <p style={{ margin: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px 24px", color: "#3D3D3D" }}>
            {"No occupation codes match that search. Try a different job title, or the four-digit code."}
          </p>
        ) : null}
        {" "}
        {(v.codes || []).map((c: any, c_i: number) => (
          <Fragment key={c_i}>
            {" "}
            <article style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px 24px", display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px", color: "#CD2C24", minWidth: "90px" }}>
                {c.code}
              </span>
              {" "}
              <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                {" "}
                <h3 style={{ margin: "0", fontSize: "18px" }}>
                  {c.title}
                </h3>
                {" "}
                <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                  {c.examplesLabel}{c.examples}
                </p>
                {" "}
                <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                  {"Eligibility and salary rules: always check the current Skilled Worker guidance on GOV.UK before applying."}
                </p>
                {" "}
              </div>
              {" "}
              <Link href={c.href} style={{ fontWeight: "700", padding: "10px 0" }}>
                {"See jobs \u2192"}
              </Link>
              {" "}
            </article>
            {" "}
          </Fragment>
        ))}
        {" "}
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5A5A5A", background: "#F4F1ED", borderRadius: "10px", padding: "14px 16px" }}>
          {"We don't decide which code applies to you. Your employer chooses the code, and rules can depend on your circumstances. For personal advice, "}
          <a href="https://www.gov.uk/find-an-immigration-adviser">
            {"find a regulated immigration adviser"}
          </a>
          {" (in the UK, advisers are regulated by the Immigration Advice Authority (IAA), formerly OISC)."}
        </p>
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
