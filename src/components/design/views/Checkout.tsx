/* eslint-disable */
// Generated from the design board Checkout.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CheckoutView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.55", minHeight: "100vh" }}>
      {" "}
      {" "}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px 72px", display: "flex", flexDirection: "column", gap: "24px" }}>
        {" "}
        <Link href="/pricing" style={{ alignSelf: "flex-start", fontWeight: "600" }}>
          {"\u2190 Back to plans"}
        </Link>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(32px, 4vw, 42px)" }}>
          {"Check your plan before you pay"}
        </h1>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
          {" "}
          <section aria-labelledby="sum" style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            {" "}
            <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {" "}
              <h2 id="sum" style={{ margin: "0", fontSize: "20px" }}>
                {"Your plan"}
              </h2>
              {" "}
              <div role="group" aria-label="Billing option" style={{ display: "flex", gap: "4px", background: "#F1EEEA", padding: "5px", borderRadius: "12px", alignSelf: "flex-start" }}>
                {" "}
                {v.monthly ? (
                  <>
                    {" "}
                    <button type="button" aria-pressed="true" onClick={v.pickMonthly} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", padding: "10px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                      {"Pro monthly"}
                    </button>
                    {" "}
                    <button type="button" aria-pressed="false" onClick={v.pickPass} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", padding: "10px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                      {"Pro 3-month pass"}
                    </button>
                    {" "}
                  </>
                ) : null}
                {" "}
                {v.pass ? (
                  <>
                    {" "}
                    <button type="button" aria-pressed="false" onClick={v.pickMonthly} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", padding: "10px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                      {"Pro monthly"}
                    </button>
                    {" "}
                    <button type="button" aria-pressed="true" onClick={v.pickPass} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", padding: "10px 18px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                      {"Pro 3-month pass"}
                    </button>
                    {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "minmax(84px, 28%) minmax(0, 1fr)", gap: "10px 14px", fontSize: "15px" }}>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Plan"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {v.planName}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Price"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {v.price}{" "}{v.unit}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Tax"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"Any tax that applies is shown on the secure payment page before you pay."}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {v.renewLabel}
                </dt>
                <dd style={{ margin: "0" }}>
                  {v.renewText}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Cancellation"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"Any time in My account \u203a Billing. Access continues to the end of the paid period."}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Refunds"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"14-day cancellation right. See our "}
                  <Link href="/refunds">
                    {"refunds and cancellation policy"}
                  </Link>
                  {"."}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Seller"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"TALENTSPONSOR GLOBAL LTD (company no. 17567320), 99 The Strand, Semington, Trowbridge, England, BA14 6LL"}
                </dd>
                {" "}
              </dl>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#0B101A", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
              {" "}
              <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "4px" }}>
                {" "}
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.1em", color: "#FF8A82" }}>
                  {"BILLING CURRENCY"}
                </span>
                {" "}
                <strong style={{ fontSize: "20px" }}>
                  {"You'll be charged "}{v.price}{" in "}{v.curName}
                </strong>
                {" "}
                <span style={{ fontSize: "14px", color: "#D5D8DE" }}>
                  {v.fxNote}{" Your receipt and renewal reminders show the same currency. If your card is in a different currency, your bank may add its own conversion fee."}
                </span>
                {" "}
              </div>
              {" "}
              <div role="group" aria-label="Currency" style={{ display: "flex", gap: "4px", background: "rgba(255,255,255,0.12)", padding: "4px", borderRadius: "10px" }}>
                {" "}
                {v.usd ? (
                  <>
                    <button type="button" aria-pressed="true" onClick={v.pickUSD} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"US$"}
                    </button>
                    <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u00a3 GBP"}
                    </button>
                    <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u20b9 INR"}
                    </button>
                  </>
                ) : null}
                {" "}
                {v.gbp ? (
                  <>
                    <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"US$"}
                    </button>
                    <button type="button" aria-pressed="true" onClick={v.pickGBP} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u00a3 GBP"}
                    </button>
                    <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u20b9 INR"}
                    </button>
                  </>
                ) : null}
                {" "}
                {v.inr ? (
                  <>
                    <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"US$"}
                    </button>
                    <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#FFFFFF", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u00a3 GBP"}
                    </button>
                    <button type="button" aria-pressed="true" onClick={v.pickINR} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", padding: "8px 14px", borderRadius: "7px", minHeight: "40px", cursor: "pointer" }}>
                      {"\u20b9 INR"}
                    </button>
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <h2 style={{ margin: "0", fontSize: "20px" }}>
                {"Payment"}
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D", background: "#F4F1ED", borderRadius: "8px", padding: "10px 12px" }}>
                {"You'll enter your card on Stripe's secure payment page. We never see or store your card details."}
              </p>
              {" "}
              <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "15px" }}>
                <input type="checkbox" checked={v.agreed} onChange={v.toggleAgreed} style={{ width: "20px", height: "20px", flex: "none", accentColor: "#CD2C24", marginTop: "2px" }} />
                {"I understand this subscription gives me research tools only. It does not include or guarantee a job, an interview or a visa."}
              </label>
              {" "}
              {v.canPay ? (
                <button type="button" onClick={v.pay} style={{ border: "0", background: "#CD2C24", color: "#FFFFFF", borderRadius: "10px", minHeight: "54px", fontWeight: "700", fontSize: "17px", cursor: "pointer" }}>
                  {v.paying ? "Opening secure payment\u2026" : "Pay " + v.price}
                </button>
              ) : (
                <button type="button" disabled aria-disabled="true" style={{ border: "1.5px dashed #C9C4BE", background: "#F4F1ED", color: "#6B6B6B", borderRadius: "10px", minHeight: "54px", fontWeight: "700", fontSize: "17px", cursor: "not-allowed" }}>
                  {"Pay "}{v.price}{" \u2013 tick the box above"}
                </button>
              )}
              {v.payError ? (
                <p role="alert" style={{ margin: "0", fontSize: "14px", color: "#8E1C17", background: "#FFF6F5", border: "1px solid #F3C9C5", borderRadius: "8px", padding: "10px 12px" }}>
                  {v.payError}
                </p>
              ) : null}
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <aside style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "17px" }}>
              {"What you'll receive"}
            </h2>
            {" "}
            <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#5A5A5A" }}>
                {"EMAIL RECEIPT \u00b7 PREVIEW"}
              </span>
              {" "}
              <strong>
                {"Receipt from TALENTSPONSOR GLOBAL LTD"}
              </strong>
              {" "}
              <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "1fr auto", gap: "4px 12px", fontSize: "14px" }}>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {v.planName}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {v.price}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Currency"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {v.curCode}
                </dd>
                {" "}
                <dt style={{ color: "#5A5A5A" }}>
                  {"Date"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"9 Nov 2026"}
                </dd>
                {" "}
              </dl>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#5A5A5A" }}>
                {v.noticeTag}
              </span>
              {" "}
              <strong>
                {v.noticeTitle}
              </strong>
              {" "}
              <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                {v.noticeText}
              </p>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
              {"The currency stays the same from this page to checkout, receipts and renewals. To change it later, cancel and choose a new plan."}
            </p>
            {" "}
          </aside>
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
