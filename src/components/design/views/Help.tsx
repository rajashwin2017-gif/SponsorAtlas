/* eslint-disable */
// Generated from the design board Help.dc.html — edit with care.
import { Fragment } from "react";

export function HelpView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: "18px", alignItems: "center", textAlign: "center" }}>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "48px", lineHeight: "1.06", letterSpacing: "-0.02em" }}>
            {"How can we help?"}
          </h1>
          {" "}
          <form aria-label="Search help" style={{ width: "100%", display: "flex", background: "#FFFFFF", borderRadius: "12px", padding: "6px" }}>
            {" "}
            <label htmlFor="hs" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
              {"Search help articles"}
            </label>
            {" "}
            <input id="hs" type="text" placeholder="Search for an answer, e.g. cancel my plan" style={{ flex: "1", border: "0", padding: "12px 14px", fontSize: "17px", minHeight: "48px", color: "#141414" }} />
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 72px", display: "flex", flexDirection: "column", gap: "48px" }}>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"Searching for jobs"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Filters, saved searches and alerts"}
            </span>
          </a>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"Sponsorship labels"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Visa support stated, restricted or unconfirmed"}
            </span>
          </a>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"UK job and offer checks"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Reports, employer confirmation, privacy"}
            </span>
          </a>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"Plans and billing"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Upgrades, passes, cancelling, receipts"}
            </span>
          </a>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"Reporting a listing"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Wrong details, expired jobs, fraud"}
            </span>
          </a>
          {" "}
          <a href="#faq" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontWeight: "700", fontSize: "17px" }}>
              {"Your account"}
            </span>
            <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
              {"Sign-in, password, data and deletion"}
            </span>
          </a>
          {" "}
        </div>
        {" "}
        <section id="faq" aria-labelledby="fh" style={{ display: "flex", flexDirection: "column", maxWidth: "860px" }}>
          {" "}
          <h2 id="fh" style={{ margin: "0 0 14px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {"Common questions"}
          </h2>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }} open>
            <summary style={{ fontWeight: "700" }}>
              {"Where does your information come from?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Licence details come from the Home Office Register of Licensed Sponsors (Open Government Licence v3.0). Each vacancy links to its original advert and shows when we last checked it."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"Can you help me with recruitment, my CV or training?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"The Sponsor Finder doesn\u2019t recruit \u2013 you apply directly to employers, for free. If you want extra help, our sister company "}
              <a href="https://talentsponsor.co.uk/#candidates">
                {"TalentSponsor Global"}
              </a>
              {" offers free candidate registration plus optional CV, interview and career coaching and short training courses. It\u2019s a separate, optional service with its own terms, and it doesn\u2019t give immigration advice."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"If an employer has a sponsor licence, will they sponsor me?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Not necessarily. A licence means they can sponsor, not that every role is sponsored. Look at the job's sponsorship label and confirm with the employer."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"What does a UK job and offer checks report tell me?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Which facts match official sources, any warning signs (with the exact document and page), what's still unknown and what to do next. It isn't Home Office approval, a visa decision or a guarantee that a document is genuine."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"I've already paid a recruiter. What should I do?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Keep every message and receipt, contact your bank or payment provider quickly, and report it through the official GOV.UK visa scam route. Start a check so we can review the details with you."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"How do I report a wrong or expired listing?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Use \"Report this listing\" on the job page. Choose wrong details, expired job or suspected fraud. Our team reviews every report."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", borderBottom: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"Do you give immigration advice?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"No. For advice about your own situation, please "}
              <a href="https://www.gov.uk/find-an-immigration-adviser">
                {"find a regulated immigration adviser"}
              </a>
              {" (in the UK, advisers are regulated by the Immigration Advice Authority (IAA), formerly OISC)."}
            </p>
          </details>
          {" "}
        </section>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {" "}
          <div style={{ flex: "1 1 420px", minWidth: "0", background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"Still need help?"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#D4D4D4" }}>
              {"Email our support team. We aim to reply within [2 working days]."}
            </p>
            {" "}
            <a href="mailto:support@thesponsorfinder.com">{"support@thesponsorfinder.com"}</a>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "1 1 420px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"Looking for recruitment or career support?"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D" }}>
              {"Our sister company offers recruitment services, career support and consultations."}
            </p>
            {" "}
            <a href="https://talentsponsor.co.uk" style={{ alignSelf: "flex-start", fontWeight: "700", padding: "8px 0" }}>
              {"Visit TalentSponsor Global \u2197"}
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </main>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
