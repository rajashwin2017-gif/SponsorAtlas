/* eslint-disable */
// Generated from the design board LegalPrivacy.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function LegalPrivacyView({ v = {} }: { v?: any }) {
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
            {"Privacy policy"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "680px" }}>
            {"What personal data we collect, why, and the choices you have."}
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
          <Link href="/privacy" aria-current="page" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", background: "#141414", color: "#FFFFFF", fontWeight: "700", textDecoration: "none" }}>
            {"Privacy policy"}
          </Link>
          <Link href="/cookies" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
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
              {"Who is responsible"}
            </h2>
            <p style={{ margin: "0" }}>
              {"The data controller is TALENTSPONSOR GLOBAL LTD (company no. 17567320), 99 The Strand, Semington, Trowbridge, England, BA14 6LL. Privacy contact: "}
              <a href="mailto:privacy@thesponsorfinder.com">
                {"privacy@thesponsorfinder.com"}
              </a>
              {". ICO registration number: "}
              <span style={{ color: "#8A5A00" }}>
                {"to be added before launch"}
              </span>
              {"."}
            </p>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"What we collect"}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "520px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Data"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Examples"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Why"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Account details"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Name, email, password (stored securely)"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"To run your account"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Profile answers"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Nationality, country you live in, qualifications, English level, jobs you're interested in"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"To show countries and jobs that may fit you"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Documents you upload"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Job offers, contracts, letters for a check"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"To carry out the check you asked for"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Payment records"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Plan, amount, currency, date. Card details are handled by our payment provider, not stored by us"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"To take payment, issue receipts and meet tax rules"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Usage data"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Pages viewed, device type, approximate location from IP"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Security, fixing problems and, with your consent, analytics"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Job alerts"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Email or WhatsApp number, alert preferences"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"To send the alerts you asked for"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Our legal reasons"}
            </h2>
            <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                <strong>
                  {"Contract"}
                </strong>
                {": to provide your account, plan and checks."}
              </li>
              <li>
                <strong>
                  {"Consent"}
                </strong>
                {": job alerts, marketing emails and analytics cookies. You can withdraw consent at any time."}
              </li>
              <li>
                <strong>
                  {"Legitimate interests"}
                </strong>
                {": keeping the service secure and preventing fraud."}
              </li>
              <li>
                <strong>
                  {"Legal obligation"}
                </strong>
                {": keeping financial records."}
              </li>
            </ul>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Who we share it with"}
            </h2>
            <p style={{ margin: "0" }}>
              {"We never sell your data, and we never send your details to an employer unless you choose to apply or ask us to. We use trusted service providers for hosting, payments, email and messaging. Some may process data outside the UK; when they do, we use approved safeguards such as UK adequacy regulations or the International Data Transfer Agreement."}
            </p>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"How long we keep it"}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "520px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Data"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", fontSize: "13px", color: "#5A5A5A", borderBottom: "1px solid #E8E5E1" }}>
                      {"Kept for"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Account and profile"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"While your account is open, then deleted within 90 days"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Documents uploaded for a check"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Deleted 30 days after the report is ready, unless you delete them sooner"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Payment records"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"6 years, for tax law"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Job alert details"}
                    </td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid #F1EEEA", verticalAlign: "top" }}>
                      {"Until you unsubscribe"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "0" }}>
              <span style={{ color: "#8A5A00" }}>
                {"Retention periods to be confirmed before launch."}
              </span>
            </p>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Your rights"}
            </h2>
            <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                {"See a copy of your data"}
              </li>
              <li>
                {"Correct it"}
              </li>
              <li>
                {"Delete it"}
              </li>
              <li>
                {"Restrict or object to how we use it"}
              </li>
              <li>
                {"Take it to another service"}
              </li>
              <li>
                {"Withdraw consent"}
              </li>
            </ul>
            <p style={{ margin: "0" }}>
              {"Email "}
              <a href="mailto:privacy@thesponsorfinder.com">
                {"privacy@thesponsorfinder.com"}
              </a>
              {". We reply within one month. You can also complain to the Information Commissioner's Office at "}
              <a href="https://ico.org.uk/make-a-complaint/">
                {"ico.org.uk"}
              </a>
              {"."}
            </p>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Children"}
            </h2>
            <p style={{ margin: "0" }}>
              {"The Sponsor Finder is for people aged 18 and over."}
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
