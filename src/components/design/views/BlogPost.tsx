/* eslint-disable */
// Generated from the design board BlogPost.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function BlogPostView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "18px", lineHeight: "1.7", minHeight: "100vh" }}>
      {" "}
      {" "}
      <article style={{ maxWidth: "760px", margin: "0 auto", padding: "48px 24px 72px", display: "flex", flexDirection: "column", gap: "22px" }}>
        {" "}
        <Link href="/blog" style={{ alignSelf: "flex-start", fontSize: "15px", fontWeight: "600" }}>
          {"\u2190 All articles"}
        </Link>
        {" "}
        <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#CD2C24" }}>
          {"AVOIDING SCAMS"}
        </span>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
          {"How to spot a fake UK sponsorship job offer"}
        </h1>
        {" "}
        <p style={{ margin: "0", fontSize: "15px", color: "#5A5A5A" }}>
          {"The Sponsor Finder team \u00b7 9 Nov 2026 \u00b7 6 min read \u00b7 Last reviewed 9 Nov 2026"}
        </p>
        {" "}
        <div aria-hidden="true" style={{ aspectRatio: "16 / 8", borderRadius: "18px", background: "#CD2C24", position: "relative", overflow: "hidden", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "10px" }}>
          <svg width="260" height="260" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-30px", top: "-30px", opacity: "0.3" }}>
            <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
            <path d="M12 8v4M12 15.5v.5" />
          </svg>
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "72px", lineHeight: "1", color: "#FFFFFF" }}>
            {"5"}
          </span>
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px", lineHeight: "1.15", color: "#FFFFFF", maxWidth: "70%" }}>
            {"warning signs of a fake job offer"}
          </span>
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "20px", color: "#3D3D3D" }}>
          {"Most sponsored job offers are genuine. But fake offers do circulate, and they usually follow the same patterns. Here's what to look for, and how to check before you share documents or pay anything."}
        </p>
        {" "}
        <h2 style={{ margin: "12px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
          {"Warning signs"}
        </h2>
        {" "}
        <ul style={{ margin: "0", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <li>
            <strong>
              {"You're asked to pay"}
            </strong>
            {" for the job, a \"CoS fee\" or a refundable deposit."}
          </li>
          {" "}
          <li>
            <strong>
              {"The offer comes from a free email address"}
            </strong>
            {" or a messaging app, not the employer's own domain."}
          </li>
          {" "}
          <li>
            <strong>
              {"There was no real interview"}
            </strong>
            {", or the offer arrived very quickly."}
          </li>
          {" "}
          <li>
            <strong>
              {"You're pressured to act fast"}
            </strong>
            {" \u2013 \"pay today or lose the place\"."}
          </li>
          {" "}
          <li>
            <strong>
              {"Details don't match"}
            </strong>
            {" \u2013 the salary, job title or location changes between the advert and the letter."}
          </li>
          {" "}
        </ul>
        {" "}
        <p style={{ margin: "0", padding: "16px 20px", background: "#FAF8F6", borderLeft: "0", borderRadius: "12px", fontSize: "16px", color: "#3D3D3D" }}>
          {"One warning sign doesn't prove an offer is fake. But it's a reason to stop and check before you go further."}
        </p>
        {" "}
        <h2 style={{ margin: "12px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
          {"How to check an offer"}
        </h2>
        {" "}
        <ol style={{ margin: "0", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <li>
            {"Look the employer up on the Home Office sponsor register. Remember: a licence means they "}
            <em>
              {"can"}
            </em>
            {" sponsor, not that this job is sponsored."}
          </li>
          {" "}
          <li>
            {"Find the employer's contact details yourself \u2013 from their official website \u2013 rather than using the ones in the message."}
          </li>
          {" "}
          <li>
            {"Ask the employer directly whether the vacancy and the recruiter are genuine."}
          </li>
          {" "}
          <li>
            {"Compare every document: names, dates, salary, hours and location should match."}
          </li>
          {" "}
        </ol>
        {" "}
        <div style={{ background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "28px", display: "flex", flexWrap: "wrap", gap: "16px 24px", alignItems: "center", justifyContent: "space-between" }}>
          {" "}
          <div style={{ flex: "1 1 360px" }}>
            <p style={{ margin: "0", fontWeight: "700", fontSize: "20px" }}>
              {"Want us to check it with you?"}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "16px", color: "#D4D4D4" }}>
              {"Upload the advert, offer or message and get a private report."}
            </p>
          </div>
          {" "}
          <Link href="/checks" style={{ display: "inline-flex", alignItems: "center", gap: "12px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "16px", padding: "7px 7px 7px 18px", borderRadius: "10px" }}>
            {"UK job and offer checks "}
            <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {"\u2192"}
            </span>
          </Link>
          {" "}
        </div>
        {" "}
        <h2 style={{ margin: "12px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px" }}>
          {"If you've already paid"}
        </h2>
        {" "}
        <ul style={{ margin: "0", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <li>
            {"Keep every message, receipt and bank reference."}
          </li>
          {" "}
          <li>
            {"Contact your bank or payment provider as soon as possible."}
          </li>
          {" "}
          <li>
            {"Report it through the official GOV.UK visa and immigration scam route."}
          </li>
          {" "}
        </ul>
        {" "}
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5A5A5A", borderTop: "1px solid #E8E5E1", paddingTop: "18px" }}>
          {"This article is general information, not immigration or legal advice. For advice about your situation, find a regulated immigration adviser."}
        </p>
        {" "}
      </article>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
