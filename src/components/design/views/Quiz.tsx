/* eslint-disable */
// Generated from the design board Quiz.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function QuizView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "56px 24px 80px", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#CD2C24" }}>
            {"1-MINUTE QUIZ"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.5vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.02em" }}>
            {"Find countries to explore"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", color: "#3D3D3D" }}>
            {"Answer four questions to see countries and routes you could explore. This is not a visa eligibility check."}
          </p>
          {" "}
        </div>
        {" "}
        {v.asking ? (
          <>
            {" "}
            <section aria-live="polite" style={{ background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "20px", padding: "32px", display: "flex", flexDirection: "column", gap: "22px", boxShadow: "0 16px 40px rgba(20,20,20,0.06)" }}>
              {" "}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {" "}
                {(v.dots || []).map((d: any, d_i: number) => (
                  <Fragment key={d_i}>
                    {" "}
                    {d.on ? (
                      <>
                        <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#CD2C24" }} />
                      </>
                    ) : null}
                    {" "}
                    {d.off ? (
                      <>
                        <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#E8E5E1" }} />
                      </>
                    ) : null}
                    {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#5A5A5A" }}>
                {"Question "}{v.num}{" of 4"}
              </p>
              {" "}
              <h2 style={{ margin: "0", fontSize: "26px", lineHeight: "1.25" }}>
                {v.question}
              </h2>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
                {" "}
                {(v.opts || []).map((o: any, o_i: number) => (
                  <Fragment key={o_i}>
                    {" "}
                    <button type="button" onClick={o.pick} style={{ textAlign: "left", border: "1.5px solid #D6D2CD", background: "#FFFFFF", borderRadius: "14px", padding: "18px 20px", minHeight: "64px", fontWeight: "700", fontSize: "17px", color: "#141414", cursor: "pointer" }}>
                      {o.label}
                    </button>
                    {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              {v.canBack ? (
                <>
                  <button type="button" onClick={v.back} style={{ alignSelf: "flex-start", border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "600", padding: "10px 0", cursor: "pointer" }}>
                    {"\u2190 Back"}
                  </button>
                </>
              ) : null}
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {v.done ? (
          <>
            {" "}
            <section aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
                {"Countries to explore"}
              </h2>
              {" "}
              <p style={{ margin: "-8px 0 0", color: "#3D3D3D" }}>
                {"Based on your answers: "}
                <strong>
                  {v.summary}
                </strong>
                {". These are starting points to research, not decisions about whether you would get a visa."}
              </p>
              {" "}
              {(v.results || []).map((r: any, r_i: number) => (
                <Fragment key={r_i}>
                  {" "}
                  <article style={{ background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "18px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "16px 24px", alignItems: "center" }}>
                    {" "}
                    <span style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "800" }}>
                      {r.code}
                    </span>
                    {" "}
                    <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                      {" "}
                      <h3 style={{ margin: "0", fontSize: "20px" }}>
                        {r.name}{" "}
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#CD2C24" }}>
                          {"\u00b7 "}{r.route}
                        </span>
                      </h3>
                      {" "}
                      <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                        <strong>
                          {"Why it matches:"}
                        </strong>
                        {" "}{r.why}
                      </p>
                      {" "}
                      <p style={{ margin: "0", color: "#5A5A5A", fontSize: "14px" }}>
                        <strong>
                          {"Still to check:"}
                        </strong>
                        {" "}{r.check}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <a href={r.href} style={{ background: "#141414", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "12px 18px", borderRadius: "8px" }}>
                      {"Read the guide"}
                    </a>
                    {" "}
                  </article>
                  {" "}
                </Fragment>
              ))}
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D", background: "#FFF1D6", borderRadius: "10px", padding: "14px 16px" }}>
                {"Matches use only your four answers. Real eligibility depends on the job offer, the route rules, your documents and the authorities' decision. For advice about your situation, speak to a regulated immigration adviser."}
              </p>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {" "}
                <Link href="/register" style={{ display: "inline-flex", alignItems: "center", gap: "14px", background: "#E0312A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "8px 8px 8px 20px", borderRadius: "12px" }}>
                  {"Save these countries "}
                  <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {"\u2192"}
                  </span>
                </Link>
                {" "}
                <button type="button" onClick={v.restart} style={{ border: "1.5px solid #141414", background: "#FFFFFF", borderRadius: "12px", padding: "0 18px", minHeight: "52px", fontWeight: "700", cursor: "pointer" }}>
                  {"Start again"}
                </button>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
