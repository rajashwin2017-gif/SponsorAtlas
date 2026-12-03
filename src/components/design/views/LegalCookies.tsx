/* eslint-disable */
// Generated from the design board LegalCookies.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function LegalCookiesView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.6", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#F5F2EE", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "56px 24px 40px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#B3241D" }}>
            {"LEGAL"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>
            {"Cookie policy"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "680px" }}>
            {"The small files and browser storage we use, and how to control them."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
            {"Last updated 9 Nov 2026 \u00b7 Draft for legal review before launch"}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "40px 24px 72px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-start" }}>
        {" "}
        <nav className="tsf-legalnav" aria-label="Legal and safety" style={{ display: "flex", flexDirection: "column", gap: "4px", alignSelf: "flex-start", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "10px" }}>
          <Link href="/terms" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Terms of service"}
          </Link>
          <Link href="/privacy" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Privacy policy"}
          </Link>
          <Link href="/cookies" aria-current="page" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", background: "#141414", color: "#FFFFFF", fontWeight: "700", textDecoration: "none" }}>
            {"Cookie policy"}
          </Link>
          <Link href="/refunds" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Refunds and cancellation"}
          </Link>
          <Link href="/report-scam" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Report a job or scam"}
          </Link>
        </nav>
        {" "}
        <article style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px", maxWidth: "760px" }}>
          {" "}
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Your choice"}
            </h2>
            <p style={{ margin: "0" }}>
              {"We only use cookies that aren't strictly necessary if you say yes. You can change your mind at any time with the settings below or the banner."}
            </p>
            <div role="group" aria-label="Cookie settings" style={{ border: "1px solid #E8E5E1", borderRadius: "12px", overflow: "hidden" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "16px 18px", borderBottom: "1px solid #F1EEEA" }}>
                <div>
                  <strong>
                    {"Necessary"}
                  </strong>
                  <div style={{ fontSize: "14px", color: "#5A5A5A" }}>
                    {"Sign-in, security, currency choice, your cookie choice"}
                  </div>
                </div>
                <span style={{ fontSize: "13px", fontWeight: "700", color: "#1F6B3A" }}>
                  {"Always on"}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "16px 18px", borderBottom: "1px solid #F1EEEA" }}>
                <label htmlFor="ck-an">
                  <strong>
                    {"Analytics"}
                  </strong>
                  <div style={{ fontSize: "14px", color: "#5A5A5A" }}>
                    {"Counts visits and shows which pages help people"}
                  </div>
                </label>
                <input id="ck-an" type="checkbox" style={{ width: "22px", height: "22px", accentColor: "#CD2C24" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "16px 18px" }}>
                <div>
                  <strong>
                    {"Marketing"}
                  </strong>
                  <div style={{ fontSize: "14px", color: "#5A5A5A" }}>
                    {"Not used"}
                  </div>
                </div>
                <span style={{ fontSize: "13px", fontWeight: "700", color: "#5A5A5A" }}>
                  {"Off"}
                </span>
              </div>
            </div>
            <div>
              <button type="button" style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "0 20px", minHeight: "48px", borderRadius: "10px", cursor: "pointer" }}>
                {"Save my choices"}
              </button>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"What we use"}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "520px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Name"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Type"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Purpose"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"How long"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"tsf-session"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Necessary"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Keeps you signed in"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Until you sign out"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"tsf-currency"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Necessary"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Remembers US$, \u00a3 or \u20b9"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"1 year"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"tsf-cookie-consent"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Necessary"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Remembers your cookie choice"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"1 year"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Analytics provider"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Analytics (only if you agree)"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Visit counts and page performance"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Up to 13 months"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0" }}>
              <span style={{ color: "#8A5A00" }}>
                {"Exact analytics tool and cookie names to be confirmed before launch."}
              </span>
            </p>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Other ways to control cookies"}
            </h2>
            <p style={{ margin: "0" }}>
              {"You can also delete or block cookies in your browser settings. Blocking necessary cookies will stop sign-in from working."}
            </p>
          </section>
          {" "}
        </article>
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
