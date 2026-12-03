/* eslint-disable */
// Generated from the design board Employers.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function EmployersView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 32px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
            {" "}
            <div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", letterSpacing: "-0.01em" }}>
                {"UK employer research"}
              </h1>
              {" "}
              <p style={{ margin: "0", fontWeight: "700", color: "#B3241D" }}>
                {"Find UK employers with a sponsor licence"}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "17px", color: "#3D3D3D", maxWidth: "760px" }}>
                {"Employer research currently covers the UK. Search 126,000+ organisations on the Home Office Register of Licensed Sponsors. A licence means an employer can sponsor \u2013 not that every role is sponsored."}
              </p>
              {" "}
            </div>
            {" "}
            <img src="/d/7617fbbafafaf944e51c002e0d0ccd1a.jpg" alt="Three nurses talking in a hospital corridor" style={{ flex: "0 1 360px", minWidth: "0", width: "100%", maxWidth: "400px", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "16px", display: "block" }} />
            {" "}
          </div>
          {" "}
          <form aria-label="Search employers" action="/search" method="get" style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end" }}>
            {" "}
            <div style={{ flex: "3 1 300px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="n" style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Employer name"}
              </label>
              <input id="n" name="n" type="text" defaultValue={v.n} placeholder="Employer name" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            </div>
            {" "}
            <div style={{ flex: "2 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="t" style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Town or city"}
              </label>
              <input id="t" name="t" type="text" defaultValue={v.t} style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            </div>
            {" "}
            <div style={{ flex: "2 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="s" style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Industry"}
              </label>
              <select id="s" name="s" defaultValue={v.s || "All industries"} style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", background: "#FFFFFF" }}>
                <option>
                  {"All industries"}
                </option>
                {(v.industries || []).map((x: string) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
            {" "}
            <button type="submit" style={{ border: "0", fontSize: "16px", cursor: "pointer", flex: "0 1 160px", textAlign: "center", background: "#CD2C24", color: "#FFFFFF", fontWeight: "700", textDecoration: "none", padding: "13px 20px", borderRadius: "8px" }}>
              {"Search"}
            </button>
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px 72px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
          {" "}
          <h2 style={{ margin: "0", fontSize: "20px" }}>
            {"Most active sponsors"}
          </h2>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
            {"Sorted by Certificates of Sponsorship assigned in 2025 (historical)"}
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", overflowX: "auto" }}>
          {" "}
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "820px", fontSize: "15px" }}>
            {" "}
            <thead>
              <tr style={{ textAlign: "left", background: "#F4F1ED" }}>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Employer"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Industry"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Licence rating"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"CoS 2025"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Open jobs"}
                </th>
                {" "}
              </tr>
            </thead>
            {" "}
            <tbody>
              {" "}
              {(v.rows || []).map((r: any, r_i: number) => (
                <Fragment key={r_i}>
                  {" "}
                  <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                    {" "}
                    <th scope="row" style={{ padding: "16px 20px", textAlign: "left" }}>
                      <Link href={r.href} style={{ fontWeight: "700", color: "#141414" }}>
                        {r.name}
                      </Link>
                      <span style={{ display: "block", fontWeight: "400", fontSize: "14px", color: "#5A5A5A" }}>
                        {r.town}{" \u00b7 "}{r.route}
                      </span>
                    </th>
                    {" "}
                    <td style={{ padding: "16px 20px", color: "#3D3D3D" }}>
                      {r.sector}
                    </td>
                    {" "}
                    <td style={{ padding: "16px 20px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: r.aRated ? "#1B6236" : "#7A4B00", background: r.aRated ? "#E6F2EA" : "#FFF1D6", padding: "4px 9px", borderRadius: "6px" }}>
                        {r.rating}
                      </span>
                    </td>
                    {" "}
                    <td style={{ padding: "16px 20px", fontWeight: "700" }}>
                      {r.cos}
                    </td>
                    {" "}
                    <td style={{ padding: "16px 20px" }}>
                      {r.jobs ? (
                        <Link href={r.jobsHref} style={{ fontWeight: "600" }}>
                          {r.jobs}
                        </Link>
                      ) : (
                        <span style={{ color: "#5A5A5A" }}>{"\u2013"}</span>
                      )}
                    </td>
                    {" "}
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
          {v.footnote}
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
