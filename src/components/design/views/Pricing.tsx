/* eslint-disable */
// Generated from the design board Pricing.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function PricingView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "64px 24px 120px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center", textAlign: "center" }}>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "52px", lineHeight: "1.05", letterSpacing: "-0.02em" }}>
            {"Simple, clear pricing"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#D4D4D4", maxWidth: "620px" }}>
            {"Searching jobs, country guides and job-offer checks are free. Paid plans add research tools. No plan includes or guarantees a job, interview or visa."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            {" "}
            <div role="group" aria-label="Currency" style={{ display: "flex", gap: "4px", background: "rgba(255,255,255,0.1)", padding: "5px", borderRadius: "12px", marginTop: "10px" }}>
              {v.usd ? (
                <>
                  <button type="button" aria-pressed="true" onClick={v.pickUSD} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"US$ USD"}
                  </button>
                  <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u00a3 GBP"}
                  </button>
                  <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u20b9 INR"}
                  </button>
                </>
              ) : null}
              {v.gbp ? (
                <>
                  <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"US$ USD"}
                  </button>
                  <button type="button" aria-pressed="true" onClick={v.pickGBP} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u00a3 GBP"}
                  </button>
                  <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u20b9 INR"}
                  </button>
                </>
              ) : null}
              {v.inr ? (
                <>
                  <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"US$ USD"}
                  </button>
                  <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u00a3 GBP"}
                  </button>
                  <button type="button" aria-pressed="true" onClick={v.pickINR} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "15px", padding: "11px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"\u20b9 INR"}
                  </button>
                </>
              ) : null}
            </div>
            {" "}
            <div role="group" aria-label="Billing option" style={{ display: "flex", gap: "4px", background: "rgba(255,255,255,0.1)", padding: "5px", borderRadius: "12px", marginTop: "10px" }}>
              {" "}
              {v.monthly ? (
                <>
                  {" "}
                  <button type="button" aria-pressed="true" onClick={v.pickMonthly} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"Monthly"}
                  </button>
                  {" "}
                  <button type="button" aria-pressed="false" onClick={v.pickPass} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"3-month pass"}
                  </button>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.pass ? (
                <>
                  {" "}
                  <button type="button" aria-pressed="false" onClick={v.pickMonthly} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"Monthly"}
                  </button>
                  {" "}
                  <button type="button" aria-pressed="true" onClick={v.pickPass} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                    {"3-month pass"}
                  </button>
                  {" "}
                </>
              ) : null}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#D5D8DE" }}>
            {"Prices in "}{v.curName}{". Our prices are set in pounds \u2013 US$ and \u20b9 prices are the exact equivalent at the day\u2019s exchange rate, and the amount is fixed when you pay. Checkout, reminders and receipts use the same currency."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "-80px auto 0", padding: "0 24px 72px", display: "flex", flexDirection: "column", gap: "48px" }}>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "20px" }}>
          {" "}
          <div style={{ border: "1px solid #E0DCD7", borderRadius: "18px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", background: "#FFFFFF", boxShadow: "0 16px 40px rgba(20,20,20,0.08)" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "20px" }}>
              {"Free"}
            </h2>
            {" "}
            <p style={{ margin: "0" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "48px" }}>
                {"Free"}
              </span>
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A", minHeight: "44px" }}>
              {"Free forever. No card needed."}
            </p>
            {" "}
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px" }}>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Search jobs in all countries"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Country guides and the explore quiz"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Check a job or offer"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Save jobs and set alerts"}
              </li>
            </ul>
            {" "}
            <Link href="/register" style={{ textAlign: "center", border: "1.5px solid #141414", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "14px", borderRadius: "10px" }}>
              {"Start free"}
            </Link>
            {" "}
          </div>
          {" "}
          <div style={{ border: "2px solid #CD2C24", borderRadius: "18px", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", background: "#FFFFFF", boxShadow: "0 16px 40px rgba(205,44,36,0.16)" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: "0", fontSize: "20px" }}>
                {"Pro"}
              </h2>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#FFFFFF", background: "#CD2C24", padding: "4px 10px", borderRadius: "999px" }}>
                {"Most popular"}
              </span>
            </div>
            {" "}
            <p style={{ margin: "0", display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "48px" }}>
                {v.proPrice}
              </span>
              <span style={{ color: "#5A5A5A" }}>
                {v.unit}
              </span>
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A", minHeight: "44px" }}>
              {v.terms}
            </p>
            {" "}
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px" }}>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Everything in Free"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Employer sponsorship history (UK)"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Strength and Opportunity breakdowns"}
              </li>
              <li style={{ display: "flex", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "#CD2C24", fontWeight: "800" }}>
                  {"\u2713"}
                </span>
                {"Application tracker"}
              </li>
            </ul>
            {" "}
            <Link href={v.checkoutHref} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "7px 7px 7px 20px", borderRadius: "10px" }}>
              {"Choose Pro "}
              <span style={{ width: "38px", height: "38px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {"\u2192"}
              </span>
            </Link>
            {" "}
          </div>
          {" "}
          <div style={{ border: "1px solid #E0DCD7", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "14px", background: "#141414", color: "#FFFFFF" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "20px" }}>
              {"For employers"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px", lineHeight: "1.15" }}>
              {"List a sponsored vacancy"}
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", color: "#D5D8DE" }}>
              {"Planned. Employers who offer sponsorship or visa support may be able to submit vacancies for review. Candidates never pay to apply for a job."}
            </p>
            {" "}
            <Link href="/help" style={{ marginTop: "auto", textAlign: "center", background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "14px", borderRadius: "10px" }}>
              {"Ask about employer listings"}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <section aria-labelledby="terms" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {" "}
          <div style={{ flex: "2 1 560px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <h2 id="terms" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px" }}>
              {"Exact terms before you pay"}
            </h2>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "170px minmax(0, 1fr)", gap: "10px 16px", fontSize: "15px" }}>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Billing currency"}
              </dt>
              <dd style={{ margin: "0" }}>
                <strong>
                  {v.curName}
                </strong>
                {". Shown here, at checkout, on renewal reminders and on receipts. Change it with the currency selector before you pay."}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Monthly price"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"Pro "}{v.pm}{" per month (tax shown at checkout)"}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"3-month pass"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"Pro "}{v.pp}{", paid once"}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Renewal"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"Monthly plans renew every month until you cancel. Passes never renew; we show the exact end date before you pay."}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Cancellation"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"Cancel any time in My account \u203a Billing. You keep access until the end of the period you've paid for."}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Refunds"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"14-day cancellation right for consumers. Full details in our "}
                <Link href="/refunds">
                  {"refunds and cancellation policy"}
                </Link>
                {". Your statutory rights are not affected."}
              </dd>
              {" "}
              <dt style={{ color: "#5A5A5A" }}>
                {"Seller"}
              </dt>
              <dd style={{ margin: "0" }}>
                {"TALENTSPONSOR GLOBAL LTD, trading as The Sponsor Finder \u2014 by TalentSponsor Global"}
              </dd>
              {" "}
            </dl>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "1 1 300px", minWidth: "0", background: "#0B101A", color: "#FFFFFF", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "20px" }}>
              {"What no plan includes"}
            </h2>
            {" "}
            <ul style={{ margin: "0", paddingLeft: "20px", color: "#D5D8DE", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <li>
                {"A job, an interview or a visa \u2013 none is ever guaranteed"}
              </li>
              {" "}
              <li>
                {"Immigration or legal advice"}
              </li>
              {" "}
              <li>
                {"CV reviews or consultations"}
              </li>
              {" "}
            </ul>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#BDBDBD" }}>
              {"Prices shown are proposals for review and are not yet live. US$ and \u20b9 prices use an example rate (\u00a31 = US$1.338 = \u20b9129.10, mid-market, July 2026); the live site will update the rate daily."}
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section aria-labelledby="cmp" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <h2 id="cmp" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {"Compare plans"}
          </h2>
          {" "}
          <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", overflowX: "auto" }}>
            {" "}
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "480px", fontSize: "15px" }}>
              {" "}
              <thead>
                <tr style={{ background: "#F4F1ED", textAlign: "left" }}>
                  <th scope="col" style={{ padding: "14px 20px" }}>
                    {"Feature"}
                  </th>
                  <th scope="col" style={{ padding: "14px 20px", textAlign: "center" }}>
                    {"Free"}
                  </th>
                  <th scope="col" style={{ padding: "14px 20px", textAlign: "center" }}>
                    {"Pro"}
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
                      <th scope="row" style={{ padding: "14px 20px", textAlign: "left", fontWeight: "500" }}>
                        {r.f}
                      </th>
                      <td style={{ padding: "14px 20px", textAlign: "center", fontWeight: "600" }}>
                        {r.a}
                      </td>
                      <td style={{ padding: "14px 20px", textAlign: "center", fontWeight: "600" }}>
                        {r.b}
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
            {"Subscriptions don't include CV reviews, consultations or any guarantee of employment, sponsorship or a visa."}
          </p>
          {" "}
        </section>
        {" "}
        <section aria-labelledby="bq" style={{ display: "flex", flexDirection: "column", gap: "4px", maxWidth: "820px" }}>
          {" "}
          <h2 id="bq" style={{ margin: "0 0 12px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {"Billing questions"}
          </h2>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }} open>
            <summary style={{ fontWeight: "700" }}>
              {"What's the difference between monthly and the 3-month pass?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Monthly renews every month until you cancel. The 3-month pass is paid once, gives you three months of access, and is never renewed automatically. We show the exact expiry date before you pay."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"How do I cancel?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"From My account \u203a Billing, at any time. You keep access until the end of the period you've paid for."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"I already have a subscription. Will anything change?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"No. Existing subscriptions and purchases, including annual plans, continue as they are."}
            </p>
          </details>
          {" "}
          <details style={{ borderTop: "1px solid #DDD8D2", borderBottom: "1px solid #DDD8D2", padding: "18px 0" }}>
            <summary style={{ fontWeight: "700" }}>
              {"Who will charge me?"}
            </summary>
            <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
              {"Payments are taken by TALENTSPONSOR GLOBAL LTD (company no. 17567320). You'll see the full amount, any tax and the billing currency (US$, \u00a3 or \u20b9) before you pay. Your receipt and renewal reminders use the same currency."}
            </p>
          </details>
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
