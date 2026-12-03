/* eslint-disable */
// Generated from the design board CheckReport.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CheckReportView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      {" "}
      <main style={{ maxWidth: "1160px", margin: "0 auto", padding: "40px 24px 88px", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
              {"Case TSF-[000000] \u00b7 Job advert check \u00b7 Report version 1 \u00b7 Issued [9 Nov 2026, 11:42]"}
            </p>
            {" "}
            <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", lineHeight: "1.15" }}>
              {"Senior Care Assistant at Example Care Ltd"}
            </h1>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {" "}
            <button type="button" style={{ border: "1.5px solid #141414", background: "#FFFFFF", color: "#141414", borderRadius: "8px", minHeight: "46px", padding: "0 16px", fontWeight: "600", cursor: "pointer" }}>
              {"Download PDF"}
            </button>
            {" "}
            <button type="button" style={{ border: "1.5px solid #C9C4BE", background: "#FFFFFF", color: "#3D3D3D", borderRadius: "8px", minHeight: "46px", padding: "0 16px", fontWeight: "600", cursor: "pointer" }}>
              {"Delete case"}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
          {" "}
          <section aria-labelledby="out" style={{ flex: "2 1 560px", minWidth: "0", background: "#141414", color: "#FFFFFF", borderRadius: "18px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#BDBDBD" }}>
              {"OUTCOME"}
            </p>
            {" "}
            <h2 id="out" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1.15" }}>
              {"Further checks needed"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#E0E0E0" }}>
              {"We found "}
              <strong style={{ color: "#FFFFFF" }}>
                {"3 concerns"}
              </strong>
              {" and couldn't complete "}
              <strong style={{ color: "#FFFFFF" }}>
                {"5 checks"}
              </strong>
              {". Some checks need the employer to confirm details directly."}
            </p>
            {" "}
            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", background: "rgba(205,44,36,0.18)", border: "1px solid rgba(255,138,130,0.5)", borderRadius: "10px", padding: "14px 16px" }}>
              {" "}
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF8A82" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}>
                <path d="M12 3l9.5 17h-19z" />
                <path d="M12 10v4M12 17v.5" />
              </svg>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#FFFFFF" }}>
                {"We recommend you "}
                <strong>
                  {"don't pay anything"}
                </strong>
                {" until the payment concern has been reviewed."}
              </p>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", color: "#A8A8A8" }}>
              {"Possible outcomes: No obvious warning signs found \u00b7 Further checks needed \u00b7 Potential warning signs identified \u00b7 Unable to assess. Initial findings are provisional until a reviewer approves them. We check available information and look for inconsistencies or warning signs. We cannot authenticate a Certificate of Sponsorship through a public Home Office database or guarantee that an offer, employer or visa application is genuine or valid."}
            </p>
            {" "}
          </section>
          {" "}
          <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <section aria-labelledby="conf" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <h2 id="conf" style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#5A5A5A" }}>
                {"EMPLOYER CONFIRMATION"}
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>
                {"Permission needed"}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                {"Checks 05, 07 and 14 need the employer to confirm. Give permission and we'll contact them through details we find independently."}
              </p>
              {" "}
              <button type="button" style={{ marginTop: "4px", border: "0", background: "#CD2C24", color: "#FFFFFF", borderRadius: "8px", minHeight: "46px", fontWeight: "700", cursor: "pointer" }}>
                {"Allow employer contact"}
              </button>
              {" "}
            </section>
            {" "}
            <section aria-labelledby="cur" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <h2 id="cur" style={{ margin: "0", fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#5A5A5A" }}>
                {"SOURCES CHECKED"}
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                {"Home Office sponsor register \u00b7 published 8 Nov 2026 \u00b7 current"}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                {"Companies House \u00b7 checked [9 Nov 2026, 11:40]"}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                {"Employer careers page \u00b7 checked [9 Nov 2026, 11:41]"}
              </p>
              {" "}
            </section>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <section aria-labelledby="chk" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "18px", padding: "8px 0" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "20px 28px 12px" }}>
            {" "}
            <h2 id="chk" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "24px" }}>
              {"All 11 checks"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
              {"Scope: job advert \u00b7 checks 01\u201309, 13 and 14 \u00b7 offer and CoS checks (10\u201312) not included"}
            </p>
            {" "}
          </div>
          {" "}
          <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
            {" "}
            {(v.checks || []).map((c: any, c_i: number) => (
              <Fragment key={c_i}>
                {" "}
                <li style={{ borderTop: "1px solid #EEEBE7", padding: "18px 28px", display: "flex", flexWrap: "wrap", gap: "10px 20px", alignItems: "flex-start" }}>
                  {" "}
                  <span style={{ width: "34px", flex: "none", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "15px", color: "#8A8580", paddingTop: "2px" }}>
                    {c.id}
                  </span>
                  {" "}
                  <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <h3 style={{ margin: "0", fontSize: "16px" }}>
                      {c.name}
                    </h3>
                    {" "}
                    <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                      {c.text}
                    </p>
                    {" "}
                    <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                      {c.source}
                    </p>
                    {" "}
                  </div>
                  {" "}
                  {c.isSup ? (
                    <>
                      <span style={{ flex: "none", alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", padding: "5px 11px", borderRadius: "6px", whiteSpace: "nowrap", color: "#3D3D3D", background: "#EEEBE7" }}>
                        {c.state}
                      </span>
                    </>
                  ) : null}
                  {c.isCon ? (
                    <>
                      <span style={{ flex: "none", alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", padding: "5px 11px", borderRadius: "6px", whiteSpace: "nowrap", color: "#FFFFFF", background: "#B3241D" }}>
                        {c.state}
                      </span>
                    </>
                  ) : null}
                  {c.isInc ? (
                    <>
                      <span style={{ flex: "none", alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", padding: "5px 11px", borderRadius: "6px", whiteSpace: "nowrap", color: "#7A4F00", background: "#FFF1D6" }}>
                        {c.state}
                      </span>
                    </>
                  ) : null}
                  {c.isNot ? (
                    <>
                      <span style={{ flex: "none", alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", padding: "5px 11px", borderRadius: "6px", whiteSpace: "nowrap", color: "#3D3D3D", background: "#ECEAE7" }}>
                        {c.state}
                      </span>
                    </>
                  ) : null}
                  {c.isNa ? (
                    <>
                      <span style={{ flex: "none", alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", padding: "5px 11px", borderRadius: "6px", whiteSpace: "nowrap", color: "#3D3D3D", background: "#FFFFFF", border: "1px solid #C9C4BE" }}>
                        {c.state}
                      </span>
                    </>
                  ) : null}
                  {" "}
                </li>
                {" "}
              </Fragment>
            ))}
            {" "}
          </ul>
          {" "}
        </section>
        {" "}
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {" "}
          <section aria-labelledby="nx" style={{ flex: "2 1 520px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <h2 id="nx" style={{ margin: "0", fontSize: "20px" }}>
              {"What you can do next"}
            </h2>
            {" "}
            <ol style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "10px", color: "#3D3D3D" }}>
              {" "}
              <li>
                {"Don't pay the requested \"CoS fee\" while it's being reviewed."}
              </li>
              {" "}
              <li>
                {"Allow us to contact the employer, so we can confirm the vacancy, the recruiter and the sponsorship."}
              </li>
              {" "}
              <li>
                {"Ask the recruiter to confirm the salary in writing, and add it to this case."}
              </li>
              {" "}
            </ol>
            {" "}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", paddingTop: "4px" }}>
              {" "}
              <button type="button" style={{ border: "0", background: "#141414", color: "#FFFFFF", borderRadius: "8px", minHeight: "46px", padding: "0 18px", fontWeight: "700", cursor: "pointer" }}>
                {"Request manual review"}
              </button>
              {" "}
              <button type="button" style={{ border: "1.5px solid #141414", background: "#FFFFFF", color: "#141414", borderRadius: "8px", minHeight: "46px", padding: "0 18px", fontWeight: "600", cursor: "pointer" }}>
                {"Add evidence"}
              </button>
              {" "}
              <button type="button" style={{ border: "1.5px solid #C9C4BE", background: "#FFFFFF", color: "#3D3D3D", borderRadius: "8px", minHeight: "46px", padding: "0 18px", fontWeight: "600", cursor: "pointer" }}>
                {"Correct a finding"}
              </button>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section aria-labelledby="paid" style={{ flex: "1 1 320px", minWidth: "0", background: "#F4F1ED", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <h2 id="paid" style={{ margin: "0", fontSize: "18px" }}>
              {"Already paid?"}
            </h2>
            {" "}
            <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: "#3D3D3D" }}>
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
                <Link href="/report-scam">
                  {"Report it to us, and to Action Fraud if you are in the UK"}
                </Link>
              </li>
              {" "}
            </ul>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
              {"For personal immigration advice, "}
              <a href="https://www.gov.uk/find-an-immigration-adviser">
                {"find a regulated immigration adviser"}
              </a>
              {" (in the UK, advisers are regulated by the Immigration Advice Authority (IAA), formerly OISC)."}
            </p>
            {" "}
          </section>
          {" "}
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#3D3D3D", borderTop: "1px solid #E0DCD7", paddingTop: "20px" }}>
          {"This report records checks and evidence available on the stated date. It is not Home Office approval, a visa decision, a guarantee of authenticity or a guarantee of employment."}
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
