/* eslint-disable */
// Generated from the design board CountryGuide.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CountryGuideView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.6", width: "100%" }}>
      {" "}
      {" "}
      <section style={{ background: "#0B101A", color: "#FFFFFF", overflow: "hidden", position: "relative" }}>
        {" "}
        {v.hasImg ? (
          <>
            <img src={v.img} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: v.imgPos, display: "block" }} />
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(9,13,22,0.94) 0%, rgba(9,13,22,0.8) 45%, rgba(9,13,22,0.35) 100%), linear-gradient(0deg, rgba(9,13,22,0.6) 0%, rgba(9,13,22,0) 50%)" }} />
          </>
        ) : null}
        {" "}
        <div style={{ position: "relative", maxWidth: "1100px", margin: "0 auto", padding: "56px 24px 64px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-end", justifyContent: "space-between" }}>
          {" "}
          <div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <Link href="/countries" style={{ color: "#CFCFCF", fontWeight: "600", fontSize: "15px" }}>
              {"\u2190 All countries"}
            </Link>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
              {"COUNTRY GUIDE"}
            </span>
            {" "}
            <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(40px, 5vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.02em" }}>
              {"Work in "}{v.g.name}
            </h1>
            {" "}
            <p style={{ margin: "0", fontSize: "19px", color: "#D5D8DE", maxWidth: "620px" }}>
              {v.g.intro}
            </p>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {" "}
              <div style={{ border: "1.5px solid rgba(255,255,255,0.75)", borderRadius: "10px", padding: "7px 14px", display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em", color: "#D5D8DE" }}>
                  {"MAIN ROUTES"}
                </span>
                <span style={{ fontWeight: "700", fontSize: "15px" }}>
                  {v.g.nroutes}
                </span>
              </div>
              {" "}
              <div style={{ border: "1.5px solid rgba(255,255,255,0.75)", borderRadius: "10px", padding: "7px 14px", display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em", color: "#D5D8DE" }}>
                  {"JOBS WITHOUT A DEGREE"}
                </span>
                <span style={{ fontWeight: "700", fontSize: "15px" }}>
                  {v.g.nodeg}
                </span>
              </div>
              {" "}
              <div style={{ border: "1.5px solid rgba(255,255,255,0.75)", borderRadius: "10px", padding: "7px 14px", display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em", color: "#D5D8DE" }}>
                  {"RULES CHECKED"}
                </span>
                <span style={{ fontWeight: "700", fontSize: "15px" }}>
                  {"9 Nov 2026"}
                </span>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <Link href="/jobs" style={{ display: "inline-flex", alignItems: "center", gap: "16px", background: "#E0312A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "8px 8px 8px 22px", borderRadius: "12px", boxShadow: "0 12px 30px rgba(224,49,42,0.45)" }}>
            {v.jobsLabel}{" "}
            <span style={{ width: "40px", height: "40px", borderRadius: "9px", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {"\u2192"}
            </span>
          </Link>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "56px 24px 72px", display: "flex", flexDirection: "column", gap: "52px" }}>
        {" "}
        <section aria-labelledby="routes" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <h2 id="routes" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "32px" }}>
            {"Visa routes"}
          </h2>
          {" "}
          <p style={{ margin: "0", color: "#3D3D3D", maxWidth: "780px" }}>
            {"Requirements depend on the route, the job and you. Salary rules below are examples for each route, not one figure for the whole country. Always check the official source."}
          </p>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            {(v.g.routes || []).map((r: any, r_i: number) => (
              <Fragment key={r_i}>
                {" "}
                <article style={{ border: "1px solid #E0DCD7", borderRadius: "16px", padding: "22px", display: "flex", flexWrap: "wrap", gap: "12px 28px" }}>
                  {" "}
                  <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <h3 style={{ margin: "0", fontSize: "19px" }}>
                      {r.name}
                    </h3>
                    {" "}
                    <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                      {r.who}
                    </p>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ flex: "2 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                    {" "}
                    <p style={{ margin: "0", fontSize: "15px" }}>
                      <strong>
                        {"Key rules:"}
                      </strong>
                      {" "}{r.rules}
                    </p>
                    {" "}
                    <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                      {"Official source: "}
                      <a href={r.url}>
                        {r.src}{" \u2197"}
                      </a>
                      {" \u00b7 checked 9 Nov 2026"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </article>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          {v.g.hasNote ? (
            <>
              <p style={{ margin: "0", fontSize: "15px", color: "#4A3000", background: "#FFF1D6", borderRadius: "10px", padding: "12px 16px" }}>
                {v.g.note}
              </p>
            </>
          ) : null}
          {" "}
        </section>
        {" "}
        <section aria-labelledby="steps" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <h2 id="steps" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "32px" }}>
            {"How it usually works"}
          </h2>
          {" "}
          <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" }}>
            {" "}
            {(v.g.steps || []).map((s: any, s_i: number) => (
              <Fragment key={s_i}>
                {" "}
                <li style={{ borderTop: "3px solid #141414", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", color: "#CD2C24" }}>
                    {s.n}
                  </span>
                  <strong style={{ fontSize: "18px" }}>
                    {s.t}
                  </strong>
                  <span style={{ color: "#3D3D3D", fontSize: "15px" }}>
                    {s.d}
                  </span>
                </li>
                {" "}
              </Fragment>
            ))}
            {" "}
          </ol>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#0B101A", color: "#FFFFFF", borderRadius: "20px", padding: "36px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px" }}>
              {"Asked to pay for a job in "}{v.g.name}{"?"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#D5D8DE" }}>
              {v.g.scam}
            </p>
            {" "}
          </div>
          {" "}
          <Link href="/checks" style={{ background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "13px 20px", borderRadius: "10px" }}>
            {"Check this job or offer"}
          </Link>
          {" "}
        </section>
        {" "}
        <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
          {"General information, not immigration advice. Rules change often \u2013 check the official source before you act, or speak to a regulated immigration adviser."}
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
