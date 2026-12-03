/* eslint-disable */
// Generated from the design board CheckStart.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CheckStartView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      {" "}
      <main style={{ maxWidth: "1040px", margin: "0 auto", padding: "56px 24px 88px", display: "flex", flexDirection: "column", gap: "36px" }}>
        {" "}
        <ol aria-label="Progress" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 28px", fontSize: "14px", fontWeight: "600", color: "#5A5A5A" }}>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center", color: "#141414" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#CD2C24", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"1"}
            </span>
            {"Choose a check"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "1.5px solid #BDB8B2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"2"}
            </span>
            {"Details and upload"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "1.5px solid #BDB8B2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"3"}
            </span>
            {"Confirm details"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "1.5px solid #BDB8B2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"4"}
            </span>
            {"Your report"}
          </li>
          {" "}
        </ol>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
          {" "}
          <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1.1", letterSpacing: "-0.01em" }}>
              {"UK job and offer checks"}
            </h1>
            {" "}
            <p style={{ margin: "0", fontWeight: "700", color: "#B3241D" }}>
              {"What would you like to check?"}
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3D3D3D", maxWidth: "720px" }}>
              {"Review a job, offer or CoS for warning signs and request employer confirmation. Every report shows all the checks for your choice, including any we couldn't complete. Job advert checks work for any country; offer and CoS checks are built for UK Skilled Worker jobs."}
            </p>
            {" "}
          </div>
          {" "}
          <img src="/d/8d1cf2785b45b245526f00b137941a14.jpg" alt="A young woman checking information on a computer" style={{ flex: "0 1 340px", minWidth: "0", width: "100%", maxWidth: "380px", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "16px", display: "block" }} />
          {" "}
        </div>
        {" "}
        <div role="note" style={{ borderLeft: "4px solid #CD2C24", background: "#FFFFFF", borderRadius: "10px", padding: "16px 18px", fontSize: "15px", color: "#141414", boxShadow: "0 1px 0 #E8E5E1" }}>
          <strong style={{ display: "block", marginBottom: "4px" }}>
            {"What these checks can and can\u2019t do"}
          </strong>
          {"We check available information and look for inconsistencies or warning signs. We cannot authenticate a Certificate of Sponsorship through a public Home Office database or guarantee that an offer, employer or visa application is genuine or valid."}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          {" "}
          <Link href="/checks/details" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "2px solid #CD2C24", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              {" "}
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#3D3D3D", background: "#F1EEEA", padding: "4px 9px", borderRadius: "6px" }}>
                {"11 checks"}
              </span>
              {" "}
            </div>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"A job advert"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
              {"Whether the employer is on the sponsor register, who they are, whether the vacancy exists, and whether the pay, hours and any fees make sense."}
            </p>
            {" "}
            <span style={{ marginTop: "auto", fontWeight: "700", color: "#CD2C24" }}>
              {"Check a job \u2192"}
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/checks/details" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              {" "}
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6l8 6 8-6" />
                <rect x="3" y="5" width="18" height="14" rx="2" />
              </svg>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#3D3D3D", background: "#F1EEEA", padding: "4px 9px", borderRadius: "6px" }}>
                {"13 checks"}
              </span>
              {" "}
            </div>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"An offer letter"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
              {"Everything in a job check, plus whether your documents agree with each other and whether the employer confirms they issued the offer."}
            </p>
            {" "}
            <span style={{ marginTop: "auto", fontWeight: "700", color: "#CD2C24" }}>
              {"Check an offer \u2192"}
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/checks/details" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              {" "}
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#3D3D3D", background: "#F1EEEA", padding: "4px 9px", borderRadius: "6px" }}>
                {"All 14 checks"}
              </span>
              {" "}
            </div>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"UK Certificate of Sponsorship check"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
              {"Compare your CoS with your other documents and ask the sponsor to confirm the assignment from their own records."}
            </p>
            {" "}
            <span style={{ marginTop: "auto", fontWeight: "700", color: "#CD2C24" }}>
              {"Review a CoS \u2192"}
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/checks/details" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              {" "}
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.5-.6-3.1-1.6M12 6v2M12 16.4v1.6" />
              </svg>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#3D3D3D", background: "#F1EEEA", padding: "4px 9px", borderRadius: "6px" }}>
                {"6 checks +"}
              </span>
              {" "}
            </div>
            {" "}
            <h2 style={{ margin: "0", fontSize: "21px" }}>
              {"A recruiter or payment request"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
              {"Whether the recruiter is authorised by the employer and whether the fee is allowed. Vacancy checks are added if a job is mentioned."}
            </p>
            {" "}
            <span style={{ marginTop: "auto", fontWeight: "700", color: "#CD2C24" }}>
              {"Check a request \u2192"}
            </span>
            {" "}
          </Link>
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {" "}
          <div style={{ flex: "1 1 420px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "17px" }}>
              {"What a check can tell you"}
            </h2>
            {" "}
            <ul style={{ margin: "0", paddingLeft: "20px", color: "#3D3D3D", fontSize: "15px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <li>
                {"Which facts match official sources, with the date each source was checked"}
              </li>
              {" "}
              <li>
                {"Warning signs, with the exact document and page they come from"}
              </li>
              {" "}
              <li>
                {"What's still unknown, and what to do next"}
              </li>
              {" "}
              <li>
                {"If you agree, what the employer confirms directly"}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "1 1 420px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "17px" }}>
              {"What it can't do"}
            </h2>
            {" "}
            <ul style={{ margin: "0", paddingLeft: "20px", color: "#3D3D3D", fontSize: "15px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <li>
                {"Guarantee a document is genuine, or that you'll get the job or a visa"}
              </li>
              {" "}
              <li>
                {"Give personal immigration advice \u2013 we'll point you to a regulated adviser"}
              </li>
              {" "}
              <li>
                {"Prove a CoS is valid from a PDF alone. Only the sponsor's records can confirm it"}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
          {"Your documents stay private and are never shared publicly. We never ask for bank logins, card numbers or SMS codes, and you don't need to upload a passport."}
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
