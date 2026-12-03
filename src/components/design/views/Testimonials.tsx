/* eslint-disable */
// Generated from the design board Testimonials.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function TestimonialsView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.6", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#0B101A", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
            {"CANDIDATE STORIES"}
          </span>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(40px, 5vw, 60px)", lineHeight: "1.04", letterSpacing: "-0.02em", maxWidth: "780px" }}>
            {"Real people. Real sponsored jobs."}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "19px", color: "#D5D8DE", maxWidth: "620px" }}>
            {"Stories from candidates who used The Sponsor Finder in their search for work abroad. Every story is published with the person's permission."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 72px", display: "flex", flexDirection: "column", gap: "56px" }}>
        {" "}
        <section aria-labelledby="soon" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "18px", padding: "36px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
          {" "}
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#B3241D" }}>
              {"REAL STORIES ONLY"}
            </span>
            {" "}
            <h2 id="soon" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.15" }}>
              {"We're new, so our first stories are on the way."}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D", fontSize: "17px" }}>
              {"We will never show made-up reviews or stock-photo \"customers\". Every story here will be from a real person, checked with them and published only with their written permission."}
            </p>
            {" "}
            <ul style={{ margin: "0", paddingLeft: "20px", color: "#3D3D3D", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>
                {"We don't pay for reviews."}
              </li>
              <li>
                {"We show the person's first name, job and country \u2013 never private details."}
              </li>
              <li>
                {"You can ask us to remove your story at any time."}
              </li>
            </ul>
            {" "}
          </div>
          {" "}
          <img src="/d/69781476d8f23133774ff2040b5db407.jpg" alt="A young woman with a suitcase looking out of an airport window" style={{ flex: "0 1 320px", minWidth: "0", width: "100%", maxWidth: "360px", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "30% 50%", borderRadius: "16px", display: "block" }} />
          {" "}
        </section>
        {" "}
        <section aria-labelledby="share" style={{ display: "flex", flexWrap: "wrap", gap: "40px", background: "#0B101A", color: "#FFFFFF", borderRadius: "20px", padding: "44px" }}>
          {" "}
          <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <h2 id="share" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1.15" }}>
              {"Found your job with us? Share your story."}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#D5D8DE" }}>
              {"We'll check the details with you and only publish what you approve. You can ask us to remove it at any time. We never pay for reviews."}
            </p>
            {" "}
          </div>
          {" "}
          <form aria-label="Share your story" onSubmit={v.onSubmit} style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {" "}
              <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="nm" style={{ fontWeight: "600", fontSize: "14px" }}>
                  {"Your name"}
                </label>
                <input id="nm" name="name" type="text" required maxLength={100} style={{ border: "0", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
              <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="rl" style={{ fontWeight: "600", fontSize: "14px" }}>
                  {"Your new role"}
                </label>
                <input id="rl" name="role" type="text" required maxLength={150} style={{ border: "0", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="st" style={{ fontWeight: "600", fontSize: "14px" }}>
                {"Your story"}
              </label>
              <textarea id="st" name="story" required minLength={20} maxLength={5000} rows={4} style={{ border: "0", borderRadius: "8px", padding: "12px 14px", resize: "vertical" }} />
            </div>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#D5D8DE" }}>
              <input type="checkbox" name="consent" required style={{ width: "20px", height: "20px", flex: "none", accentColor: "#E0312A", marginTop: "2px" }} />
              {"I agree that The Sponsor Finder may publish my story, first name and role. I can withdraw this at any time."}
            </label>
            {" "}
            <button type="submit" disabled={v.sending} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "14px", background: "#E0312A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "16px", border: "0", cursor: v.sending ? "not-allowed" : "pointer", opacity: v.sending ? "0.6" : "1", padding: "8px 8px 8px 20px", borderRadius: "12px" }}>
              {v.sending ? "Sending\u2026 " : "Send my story "}
              <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {"\u2192"}
              </span>
            </button>
            {v.error ? (
              <p role="alert" style={{ margin: "0", fontWeight: "600", color: "#FFD3CF" }}>{v.error}</p>
            ) : null}
            {v.reference ? (
              <p role="status" style={{ margin: "0", fontWeight: "600" }}>{"Thank you \u2013 we\u2019ve received your story and will be in touch before anything is published."}</p>
            ) : null}
            {" "}
          </form>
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
