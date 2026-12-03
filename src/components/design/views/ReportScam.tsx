/* eslint-disable */
// Generated from the design board ReportScam.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function ReportScamView({ v = {} }: { v?: any }) {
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
            {"STAY SAFE"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>
            {"Report a job or scam"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "680px" }}>
            {"Seen a fake job, or been asked to pay for one? Tell us. Genuine employers never charge you for a job or a Certificate of Sponsorship."}
          </p>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
            {"Last updated 9 Nov 2026"}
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
          <Link href="/cookies" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Cookie policy"}
          </Link>
          <Link href="/refunds" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", color: "#141414", fontWeight: "600", textDecoration: "none" }}>
            {"Refunds and cancellation"}
          </Link>
          <Link href="/report-scam" aria-current="page" style={{ display: "block", padding: "10px 14px", borderRadius: "8px", background: "#141414", color: "#FFFFFF", fontWeight: "700", textDecoration: "none" }}>
            {"Report a job or scam"}
          </Link>
        </nav>
        {" "}
        <article style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px", maxWidth: "760px" }}>
          {" "}
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Warning signs"}
            </h2>
            <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                {"You're asked to pay for a job, a visa, a Certificate of Sponsorship, training or a medical before an offer."}
              </li>
              <li>
                {"The offer comes from a personal email address or only over WhatsApp."}
              </li>
              <li>
                {"No interview, or a very short one, for a high salary."}
              </li>
              <li>
                {"Pressure to pay or decide today."}
              </li>
              <li>
                {"The employer can't be found on official registers."}
              </li>
            </ul>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Tell us what happened"}
            </h2>
            <form aria-label="Report a job or scam" onSubmit={v.onSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="r-type" style={{ fontWeight: "600" }}>
                  {"What are you reporting?"}
                </label>
                <select id="r-type" name="type" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", background: "#FFFFFF" }}>
                  <option>
                    {"A job on The Sponsor Finder"}
                  </option>
                  <option>
                    {"A job offer or message I received"}
                  </option>
                  <option>
                    {"An agent or recruiter"}
                  </option>
                  <option>
                    {"Something else"}
                  </option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="r-link" style={{ fontWeight: "600" }}>
                  {"Link to the advert or employer (optional)"}
                </label>
                <input id="r-link" name="link" type="url" placeholder="https://" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="r-what" style={{ fontWeight: "600" }}>
                  {"What happened?"}
                </label>
                <textarea id="r-what" name="details" required minLength={10} rows={5} placeholder="For example: they asked me to pay \u00a32,000 for a Certificate of Sponsorship." style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", fontFamily: "inherit" }} />
              </div>
              <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "15px" }}>
                <input type="checkbox" name="paid" style={{ width: "20px", height: "20px", marginTop: "3px", accentColor: "#CD2C24" }} />
                {"I have paid money or shared ID documents"}
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="r-email" style={{ fontWeight: "600" }}>
                  {"Your email, if you want a reply (optional)"}
                </label>
                <input id="r-email" name="email" type="email" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px" }} />
              </div>
              <div>
                <button type="submit" disabled={v.sending} style={{ border: "0", background: "#CD2C24", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", padding: "0 22px", minHeight: "50px", borderRadius: "10px", opacity: v.sending ? "0.6" : "1", cursor: v.sending ? "not-allowed" : "pointer" }}>
                  {v.sending ? "Sending\u2026" : "Send report"}
                </button>
              </div>
            </form>
            {v.error ? (
              <p role="alert" style={{ margin: "0", background: "#FFF6F5", border: "1px solid #F3C9C5", borderRadius: "10px", padding: "12px 14px", color: "#8E1C17", fontWeight: "600" }}>
                {v.error}
              </p>
            ) : null}
            {v.reference ? (
              <p role="status" style={{ margin: "0", background: "#E6F2EA", border: "1px solid #B9DCC4", borderRadius: "10px", padding: "12px 14px", color: "#1B6236", fontWeight: "600" }}>
                {"Thank you \u2013 your report has been sent. Your reference is "}{v.reference}{"."}
              </p>
            ) : null}
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"If you've already paid or shared documents"}
            </h2>
            <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                {"Contact your bank straight away."}
              </li>
              <li>
                {"UK: report it to Action Fraud at "}
                <a href="https://www.actionfraud.police.uk/">
                  {"actionfraud.police.uk"}
                </a>
                {" (England, Wales and Northern Ireland) or Police Scotland on 101."}
              </li>
              <li>
                {"India: report cyber fraud at "}
                <a href="https://cybercrime.gov.in/">
                  {"cybercrime.gov.in"}
                </a>
                {" or call 1930, and report unregistered recruiting agents through "}
                <a href="https://www.emigrate.gov.in/">
                  {"eMigrate"}
                </a>
                {"."}
              </li>
              <li>
                {"Elsewhere: report it to your local police and your government's overseas-employment office."}
              </li>
              <li>
                {"Keep all messages, receipts and the advert."}
              </li>
            </ul>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"After you send a report"}
            </h2>
            <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                {"You'll see a confirmation with a reference number (for example TSF-R-000123) and, if you gave your email, a copy by email. Quote it if you contact us again."}
              </li>
              <li>
                {"Every report goes into a private review queue. A member of our team reviews it, usually within 2 working days."}
              </li>
              <li>
                {"If it's about a job on our site, we may hide that job while we check it."}
              </li>
              <li>
                {"We never publish accusations automatically. Nothing you send appears on the site unless a reviewer has checked the facts."}
              </li>
              <li>
                {"We won't share your name with the employer or recruiter."}
              </li>
            </ul>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.01em" }}>
              {"Reporting to us is not reporting to the authorities"}
            </h2>
            <p style={{ margin: "0" }}>
              {"A report to The Sponsor Finder is an internal report: it helps us protect our listings, but it does not start a police or government investigation. To do that, report directly to the authorities above \u2013 for example Action Fraud in the UK, or the National Cyber Crime Reporting Portal (cybercrime.gov.in, helpline 1930) in India. We may share details with the authorities ourselves if we believe a crime has happened, and we'll tell you if we do, unless the law stops us."}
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
