/* eslint-disable */
// Generated from the design board SignIn.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function SignInView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
      {" "}
      <section className="tsf-signin" style={{ flex: "1 1 480px", minWidth: "0", position: "relative", color: "#FFFFFF", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px", minHeight: "560px", boxSizing: "border-box" }}>
        {" "}
        <Link href="/" aria-label="The Sponsor Finder home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          {" "}
          <img src="/d/acb2230b407f681ac9dfe1baef4b9650.png" alt="" style={{ width: "44px", height: "41px", display: "block" }} />
          {" "}
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "19px", color: "#FFFFFF", lineHeight: "1" }}>
              {"THE "}
              <span style={{ color: "#FF6A61" }}>
                {"SPONSOR"}
              </span>
              {" FINDER"}
            </span>
            <span style={{ fontSize: "12px", color: "#CFCFCF" }}>
              {"by TalentSponsor Global"}
            </span>
          </span>
          {" "}
        </Link>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "520px" }}>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "46px", lineHeight: "1.06", letterSpacing: "-0.02em" }}>
            {"Your UK job search, in one place."}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", color: "#E0E0E0" }}>
            {"Save jobs, set alerts and track every application from Saved to Offer."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {" "}
            <div style={{ border: "1px solid rgba(255,255,255,0.5)", borderRadius: "10px", padding: "8px 14px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: "#CFCFCF" }}>
                {"PRICE"}
              </span>
              <span style={{ fontWeight: "700" }}>
                {"Free to join"}
              </span>
            </div>
            {" "}
            <div style={{ border: "1px solid rgba(255,255,255,0.5)", borderRadius: "10px", padding: "8px 14px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em", color: "#CFCFCF" }}>
                {"DATA SOURCE"}
              </span>
              <span style={{ fontWeight: "700" }}>
                {"Home Office register"}
              </span>
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ flex: "1 1 480px", minWidth: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 24px", boxSizing: "border-box" }}>
        {" "}
        <div style={{ width: "100%", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {" "}
          <div role="tablist" aria-label="Account" style={{ display: "flex", gap: "4px", background: "#F1EEEA", padding: "4px", borderRadius: "10px" }}>
            {" "}
            {v.reg ? (
              <>
                {" "}
                <button type="button" role="tab" aria-selected="true" onClick={v.toReg} style={{ flex: "1", border: "0", background: "#FFFFFF", fontWeight: "700", padding: "10px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                  {"Create account"}
                </button>
                {" "}
                <button type="button" role="tab" aria-selected="false" onClick={v.toSign} style={{ flex: "1", border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", padding: "10px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                  {"Sign in"}
                </button>
                {" "}
              </>
            ) : null}
            {" "}
            {v.sign ? (
              <>
                {" "}
                <button type="button" role="tab" aria-selected="false" onClick={v.toReg} style={{ flex: "1", border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", padding: "10px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                  {"Create account"}
                </button>
                {" "}
                <button type="button" role="tab" aria-selected="true" onClick={v.toSign} style={{ flex: "1", border: "0", background: "#FFFFFF", fontWeight: "700", padding: "10px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                  {"Sign in"}
                </button>
                {" "}
              </>
            ) : null}
            {" "}
          </div>
          {" "}
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px" }}>
            {v.heading}
          </h2>
          {" "}
          {v.notice ? (
            <p role="status" style={{ margin: "0", fontSize: "15px", color: "#3D3D3D", background: "#F4F1ED", borderRadius: "8px", padding: "10px 12px" }}>
              {v.notice}
            </p>
          ) : null}
          {v.error ? (
            <p role="alert" style={{ margin: "0", fontSize: "15px", color: "#8E1C17", background: "#FFF6F5", border: "1px solid #F3C9C5", borderRadius: "8px", padding: "10px 12px" }}>
              {v.error}
              {v.canResend ? (
                <>
                  {" "}
                  <button type="button" onClick={v.resend} style={{ border: "0", background: "transparent", color: "#B3241D", fontWeight: "700", textDecoration: "underline", padding: "0", cursor: "pointer" }}>
                    {v.resendLabel}
                  </button>
                </>
              ) : null}
            </p>
          ) : null}
          {" "}
          <button type="button" onClick={v.google} disabled={v.busy} style={{ border: "1.5px solid #C9C4BE", background: "#FFFFFF", borderRadius: "10px", minHeight: "52px", fontWeight: "700", cursor: "pointer" }}>
            {"Continue with Google"}
          </button>
          {" "}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "#5A5A5A", fontSize: "14px" }}>
            <span style={{ flex: "1", height: "1px", background: "#E0DCD7" }} />
            {"or"}
            <span style={{ flex: "1", height: "1px", background: "#E0DCD7" }} />
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="em" style={{ fontWeight: "600" }}>
              {"Email address"}
            </label>
            <input id="em" type="email" autoComplete="email" value={v.email} onChange={v.onEmail} onKeyDown={v.onKey} style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="pw" style={{ fontWeight: "600" }}>
              {"Password"}
            </label>
            <input id="pw" type="password" autoComplete={v.reg ? "new-password" : "current-password"} value={v.password} onChange={v.onPassword} onKeyDown={v.onKey} style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            {v.sign ? (
              <>
                <Link href="/forgot-password" style={{ fontSize: "13px", alignSelf: "flex-end" }}>
                  {"Forgot your password?"}
                </Link>
              </>
            ) : null}
          </div>
          {" "}
          <button type="button" onClick={v.submit} disabled={v.busy} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: "0", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "7px 7px 7px 20px", borderRadius: "10px", boxShadow: "0 10px 24px rgba(205,44,36,0.3)", cursor: v.busy ? "wait" : "pointer", opacity: v.busy ? "0.7" : "1" }}>
            {v.cta}{" "}
            <span style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {"\u2192"}
            </span>
          </button>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
            {"By continuing you agree to our "}
            <Link href="/terms">
              {"Terms"}
            </Link>
            {" and "}
            <Link href="/privacy">
              {"Privacy policy"}
            </Link>
            {". You don't need to upload ID to browse or save jobs."}
          </p>
          {" "}
        </div>
        {" "}
      </main>
      {" "}
    </div>
    {" "}
    </>
  );
}
