/* eslint-disable */
// Generated from the design board NoDegree.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function NoDegreeView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.6", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#0B101A", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "72px 24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
            {"JOBS WITHOUT A DEGREE"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(38px, 5vw, 58px)", lineHeight: "1.05", letterSpacing: "-0.02em", maxWidth: "820px" }}>
            {"Real visa routes for jobs that don't need a degree."}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#D5D8DE", maxWidth: "680px" }}>
            {"There are fewer of these routes than many agents claim. These are the genuine ones we track, with the limits you should know before you apply."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "56px 24px 72px", display: "flex", flexDirection: "column", gap: "48px" }}>
        {" "}
        <section aria-labelledby="mean" style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          {" "}
          <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 id="mean" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
              {"\"No degree\" doesn't mean no requirements"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D" }}>
              {"Most of these jobs still ask for some of the following. Every listing on The Sponsor Finder shows them."}
            </p>
            {" "}
          </div>
          {" "}
          <ul style={{ flex: "1 1 420px", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
            {" "}
            <li style={{ background: "#FAF8F6", borderRadius: "12px", padding: "16px" }}>
              <strong style={{ display: "block" }}>
                {"Work experience"}
              </strong>
              <span style={{ fontSize: "14px", color: "#3D3D3D" }}>
                {"Often 1\u20132 years in the same kind of job"}
              </span>
            </li>
            {" "}
            <li style={{ background: "#FAF8F6", borderRadius: "12px", padding: "16px" }}>
              <strong style={{ display: "block" }}>
                {"A qualification"}
              </strong>
              <span style={{ fontSize: "14px", color: "#3D3D3D" }}>
                {"Vocational or trade certificates, e.g. care or electrical"}
              </span>
            </li>
            {" "}
            <li style={{ background: "#FAF8F6", borderRadius: "12px", padding: "16px" }}>
              <strong style={{ display: "block" }}>
                {"Language"}
              </strong>
              <span style={{ fontSize: "14px", color: "#3D3D3D" }}>
                {"English, or German for Germany; sometimes a formal test"}
              </span>
            </li>
            {" "}
            <li style={{ background: "#FAF8F6", borderRadius: "12px", padding: "16px" }}>
              <strong style={{ display: "block" }}>
                {"Licences and checks"}
              </strong>
              <span style={{ fontSize: "14px", color: "#3D3D3D" }}>
                {"Registration, driving licence, police vetting"}
              </span>
            </li>
            {" "}
          </ul>
          {" "}
        </section>
        {" "}
        <section aria-labelledby="rt" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <h2 id="rt" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {"Routes compared"}
          </h2>
          {" "}
          <div style={{ border: "1px solid #E8E5E1", borderRadius: "16px", overflowX: "auto" }}>
            {" "}
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "900px", fontSize: "15px" }}>
              {" "}
              <thead>
                <tr style={{ background: "#F4F1ED", textAlign: "left" }}>
                  <th scope="col" style={{ padding: "14px 16px" }}>
                    {"Country and route"}
                  </th>
                  <th scope="col" style={{ padding: "14px 16px" }}>
                    {"Typical jobs"}
                  </th>
                  <th scope="col" style={{ padding: "14px 16px" }}>
                    {"Usually also needed"}
                  </th>
                  <th scope="col" style={{ padding: "14px 16px" }}>
                    {"Can lead to settling?"}
                  </th>
                  <th scope="col" style={{ padding: "14px 16px" }}>
                    {"Main limit"}
                  </th>
                </tr>
              </thead>
              {" "}
              <tbody>
                {" "}
                {(v.rows || []).map((r: any, r_i: number) => (
                  <Fragment key={r_i}>
                    {" "}
                    <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                      <th scope="row" style={{ padding: "14px 16px", textAlign: "left" }}>
                        <span style={{ display: "block" }}>
                          {r.country}
                        </span>
                        <span style={{ display: "block", fontWeight: "500", fontSize: "14px", color: "#5A5A5A" }}>
                          {r.route}
                        </span>
                      </th>
                      <td style={{ padding: "14px 16px", color: "#3D3D3D" }}>
                        {r.jobs}
                      </td>
                      <td style={{ padding: "14px 16px", color: "#3D3D3D" }}>
                        {r.needs}
                      </td>
                      <td style={{ padding: "14px 16px", fontWeight: "700" }}>
                        {r.settle}
                      </td>
                      <td style={{ padding: "14px 16px", color: "#3D3D3D" }}>
                        {r.limit}
                      </td>
                    </tr>
                    {" "}
                  </Fragment>
                ))}
                {" "}
              </tbody>
              {" "}
            </table>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
            {"Rules checked 9 Nov 2026. Care work is closed to new overseas applicants in the UK, and Canada's caregiver PR pilots are paused until 2030."}
          </p>
          {" "}
        </section>
        {" "}
        <section aria-labelledby="warn" style={{ background: "#FFF1D6", borderRadius: "20px", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <h2 id="warn" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px", color: "#4A3000" }}>
            {"Be careful with \"unskilled visa job\" offers"}
          </h2>
          {" "}
          <ul style={{ margin: "0", paddingLeft: "22px", color: "#4A3000", display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <li>
              {"In Canada and Australia it's illegal to charge a worker for a sponsored job."}
            </li>
            {" "}
            <li>
              {"A work permit for Romania, Croatia or Poland doesn't let you work in Germany, Italy or the UK."}
            </li>
            {" "}
            <li>
              {"No genuine employer can \"guarantee\" a visa."}
            </li>
            {" "}
          </ul>
          {" "}
          <Link href="/checks" style={{ alignSelf: "flex-start", marginTop: "6px", background: "#141414", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "12px 18px", borderRadius: "8px" }}>
            {"Check a job offer"}
          </Link>
          {" "}
        </section>
        {" "}
        <section aria-labelledby="pop" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <h2 id="pop" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {"Popular jobs without a degree"}
          </h2>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Healthcare assistant"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Home carer"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Electrician"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Welder"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Chef"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Meat processor"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Farm worker"}
            </Link>
            {" "}
            <Link href="/jobs" style={{ border: "1px solid #C9C4BE", borderRadius: "999px", padding: "11px 18px", color: "#141414", textDecoration: "none", fontWeight: "600" }}>
              {"Truck driver"}
            </Link>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#0B101A", color: "#FFFFFF", borderRadius: "20px", padding: "36px", display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <div style={{ flex: "1 1 420px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px" }}>
              {"Not sure where to start?"}
            </h2>
            <p style={{ margin: "6px 0 0", color: "#D5D8DE" }}>
              {"Four questions, one minute, a shortlist of countries for you."}
            </p>
          </div>
          {" "}
          <Link href="/quiz" style={{ display: "inline-flex", alignItems: "center", gap: "14px", background: "#E0312A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "8px 8px 8px 20px", borderRadius: "12px" }}>
            {"Take the quiz "}
            <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {"\u2192"}
            </span>
          </Link>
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
