/* eslint-disable */
// Generated from the design board Main.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function MainView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FFFFFF", fontSize: "16px", lineHeight: "1.5" }}>
      {" "}
      {" "}
      {" "}
      <section className="tsf-hero" style={{ position: "relative", color: "#FFFFFF", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
        {" "}
        <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "120px 24px 120px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "22px" }}>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.8vw, 62px)", lineHeight: "1.05", letterSpacing: "-0.02em", maxWidth: "780px" }}>
            {"Find your next job abroad. Understand your options. Apply directly."}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: "1.55", color: "#E4E6EA", maxWidth: "560px" }}>
            {"Explore international vacancies, check the employer\u2019s stated visa support and follow the original application link."}
          </p>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {" "}
            <div style={{ display: "flex", gap: "10px", alignItems: "center", border: "1.5px solid rgba(255,255,255,0.8)", borderRadius: "10px", padding: "7px 14px" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 21V9l8-5 8 5v12" />
                <path d="M9 21v-6h6v6" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em", color: "#D5D8DE" }}>
                  {"DESTINATIONS"}
                </span>
                <span style={{ fontWeight: "700", fontSize: "15px" }}>
                  {"24 countries"}
                </span>
              </span>
            </div>
            {" "}
            <div style={{ display: "flex", gap: "10px", alignItems: "center", border: "1.5px solid rgba(255,255,255,0.8)", borderRadius: "10px", padding: "7px 14px" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.12em", color: "#D5D8DE" }}>
                  {"VISA RULES CHECKED"}
                </span>
                <span style={{ fontWeight: "700", fontSize: "15px" }}>
                  {"9 Nov 2026"}
                </span>
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center", marginTop: "8px" }}>
            {" "}
            <Link href="/jobs" style={{ display: "inline-flex", alignItems: "center", gap: "18px", background: "#E0312A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "9px 9px 9px 26px", borderRadius: "14px", boxShadow: "0 14px 36px rgba(224,49,42,0.5)" }}>
              {"Search jobs "}
              <span style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                {"\u2192"}
              </span>
            </Link>
            {" "}
            <Link href="/checks" style={{ color: "#FFFFFF", fontWeight: "600", fontSize: "16px", padding: "10px 0", textUnderlineOffset: "4px" }}>
              {"Check a UK job or offer \u2192"}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section style={{ position: "relative", padding: "0 24px", marginTop: "-56px" }}>
        {" "}
        <div style={{ maxWidth: "1152px", margin: "0 auto", background: "#FFFFFF", borderRadius: "18px", boxShadow: "0 24px 60px rgba(11,16,26,0.16)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px", boxSizing: "border-box" }}>
          {" "}
          <form aria-label="Search jobs" onSubmit={v.submitSearch} style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "stretch" }}>
            {" "}
            <div style={{ flex: "3 1 280px", display: "flex", flexDirection: "column", gap: "4px", border: "1px solid #DDD8D2", borderRadius: "12px", padding: "10px 14px" }}>
              <label htmlFor="kw" style={{ fontSize: "13px", fontWeight: "700" }}>
                {"What"}
              </label>
              <input id="kw" name="q" type="text" placeholder="Job title, skill or company" style={{ border: "0", fontSize: "17px", padding: "2px 0", color: "#141414", minHeight: "30px" }} />
            </div>
            {" "}
            <div style={{ flex: "2 1 180px", display: "flex", flexDirection: "column", gap: "4px", border: "1px solid #DDD8D2", borderRadius: "12px", padding: "10px 14px" }}>
              <label htmlFor="ctry" style={{ fontSize: "13px", fontWeight: "700" }}>
                {"Country"}
              </label>
              <select id="ctry" name="country" style={{ border: "0", fontSize: "17px", padding: "2px 0", color: "#141414", minHeight: "30px", background: "#FFFFFF" }}>
                <option>
                  {"All countries"}
                </option>
                <option>
                  {"Australia"}
                </option>
                <option>
                  {"Bahrain"}
                </option>
                <option>
                  {"Canada"}
                </option>
                <option>
                  {"Croatia"}
                </option>
                <option>
                  {"Czechia"}
                </option>
                <option>
                  {"Denmark"}
                </option>
                <option>
                  {"Estonia"}
                </option>
                <option>
                  {"Finland"}
                </option>
                <option>
                  {"Germany"}
                </option>
                <option>
                  {"Ireland"}
                </option>
                <option>
                  {"Japan"}
                </option>
                <option>
                  {"Kuwait"}
                </option>
                <option>
                  {"Malta"}
                </option>
                <option>
                  {"New Zealand"}
                </option>
                <option>
                  {"Oman"}
                </option>
                <option>
                  {"Poland"}
                </option>
                <option>
                  {"Qatar"}
                </option>
                <option>
                  {"Romania"}
                </option>
                <option>
                  {"Saudi Arabia"}
                </option>
                <option>
                  {"Singapore"}
                </option>
                <option>
                  {"Slovakia"}
                </option>
                <option>
                  {"Slovenia"}
                </option>
                <option>
                  {"United Arab Emirates"}
                </option>
                <option>
                  {"United Kingdom"}
                </option>
              </select>
            </div>
            {" "}
            <div style={{ flex: "2 1 200px", display: "flex", flexDirection: "column", gap: "4px", border: "1px solid #DDD8D2", borderRadius: "12px", padding: "10px 14px" }}>
              <label htmlFor="loc" style={{ fontSize: "13px", fontWeight: "700" }}>
                {"City"}
              </label>
              <input id="loc" name="city" type="text" placeholder="Any city" style={{ border: "0", fontSize: "17px", padding: "2px 0", color: "#141414", minHeight: "30px" }} />
            </div>
            {" "}
            <button type="submit" style={{ border: "0", cursor: "pointer", flex: "1 1 160px", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 24px", borderRadius: "12px" }}>
              {"Search"}
            </button>
            {" "}
          </form>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", justifyContent: "space-between" }}>
            {" "}
            <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "#3D3D3D", minHeight: "44px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"Only jobs where visa support is stated"}
            </label>
            {" "}
            <Link href="/search" style={{ fontWeight: "600", fontSize: "15px" }}>
              {"Research an employer instead \u2192"}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <p style={{ maxWidth: "860px", margin: "32px auto 0", textAlign: "center", fontSize: "17px", lineHeight: "1.6", color: "#3D3D3D" }}>
          {"The Sponsor Finder is a job-search and sponsor-research platform by TalentSponsor Global, helping candidates explore vacancies abroad and understand each job's visa route and sponsorship information."}
        </p>
        {" "}
        <div style={{ maxWidth: "1152px", margin: "28px auto 0", padding: "0 24px", boxSizing: "border-box" }}>
          <ul aria-label="Why The Sponsor Finder" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "12px" }}>
            <li style={{ display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "12px", padding: "14px 16px" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FCE8E6", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                <strong style={{ fontSize: "15px" }}>
                  {"Apply directly"}
                </strong>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"On the employer's own website"}
                </span>
              </span>
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "12px", padding: "14px 16px" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FCE8E6", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 8l8 8" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                <strong style={{ fontSize: "15px" }}>
                  {"No agents, no job fees"}
                </strong>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Applying is always free"}
                </span>
              </span>
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "12px", padding: "14px 16px" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FCE8E6", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v14H4z" />
                  <path d="M8 9h8M8 13h5" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                <strong style={{ fontSize: "15px" }}>
                  {"Original advert linked"}
                </strong>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Source and date on every job"}
                </span>
              </span>
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "center", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "12px", padding: "14px 16px" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#FCE8E6", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                <strong style={{ fontSize: "15px" }}>
                  {"Free scam check"}
                </strong>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Check any job or offer"}
                </span>
              </span>
            </li>
          </ul>
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="demo-h" style={{ maxWidth: "1000px", margin: "0 auto", padding: "88px 24px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
        {" "}
        <span style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: "14px", fontWeight: "700", letterSpacing: "0.25em", color: "#B3241D" }}>
          {"LIVE DEMO"}
        </span>
        {" "}
        <h2 id="demo-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(30px, 4vw, 46px)", lineHeight: "1.1", maxWidth: "760px" }}>
          {"See how a search works, from job to visa check"}
        </h2>
        {" "}
        <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "680px" }}>
          {"A real advert, start to finish: search for a job, see what the advert says about visa support, then check the main UK Skilled Worker points."}
        </p>
        {" "}
        <div className={v.demoCls} style={{ width: "100%", marginTop: "18px", textAlign: "left" }}>
          {" "}
          <div style={{ border: "1px solid #E0DCD7", borderRadius: "22px", background: "#FFFFFF", boxShadow: "0 24px 60px rgba(11,16,26,0.10)", overflow: "hidden" }}>
            {" "}
            <div aria-hidden="true" style={{ display: "flex", gap: "8px", padding: "14px 18px", borderBottom: "1px solid #EEEBE7", background: "#FAF8F6" }}>
              <i style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#E5605A" }} />
              <i style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#F2C24E" }} />
              <i style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#5BC08A" }} />
            </div>
            {" "}
            <div className="tsf-demo-win" style={{ padding: "28px" }}>
              {" "}
              <div className="tsf-demo-stage" aria-live="off">
                {" "}
                <div className="p p1" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <p style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#5A5A5A" }}>
                    {"STEP 1 \u00b7 SEARCH"}
                  </p>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", border: "1.5px solid #D6D2CD", borderRadius: "14px", padding: "16px 18px", fontSize: "18px" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A5A5A" strokeWidth="2.2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <span>
                      <span className="tsf-demo-type">
                        {"software engineer"}
                      </span>
                      <span className="tsf-demo-caret" />
                    </span>
                  </div>
                  {" "}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "700", background: "#141414", color: "#FFFFFF", padding: "6px 12px", borderRadius: "999px" }}>
                      {"IT and technology"}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: "700", border: "1.5px solid #D6D2CD", padding: "5px 12px", borderRadius: "999px" }}>
                      {"All countries"}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: "700", border: "1.5px solid #D6D2CD", padding: "5px 12px", borderRadius: "999px" }}>
                      {"Visa support stated"}
                    </span>
                  </div>
                  {" "}
                  <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                    {"Only jobs whose advert offers sponsorship or visa support are listed."}
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="p p2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {" "}
                  <p style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#5A5A5A" }}>
                    {"STEP 2 \u00b7 JOBS WITH VISA SUPPORT"}
                  </p>
                  {" "}
                  <div className="tsf-demo-row">
                    <span className="ab" aria-hidden="true" style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#FBE7E6", color: "#B3241D", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                      {"MZ"}
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <strong style={{ fontSize: "16px" }}>
                        {"Backend Engineer III \u00b7 Monzo"}
                      </strong>
                      <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                        {"London or remote (UK) \u00b7 \u00a385,000\u2013\u00a3110,000"}
                      </span>
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#1B6236", background: "#E6F2EA", padding: "5px 9px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                      {"Visa support stated"}
                    </span>
                  </div>
                  {" "}
                  <div className="tsf-demo-row">
                    <span className="ab" aria-hidden="true" style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#E8F0FA", color: "#2B5B9A", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                      {"N26"}
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <strong style={{ fontSize: "16px" }}>
                        {"Engineering Manager \u2013 Data Platform \u00b7 N26"}
                      </strong>
                      <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                        {"Berlin, Germany \u00b7 salary not stated"}
                      </span>
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#1B6236", background: "#E6F2EA", padding: "5px 9px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                      {"Visa support stated"}
                    </span>
                  </div>
                  {" "}
                  <div className="tsf-demo-row">
                    <span className="ab" aria-hidden="true" style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#F6EFE6", color: "#8A5A1E", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                      {"AN"}
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1" }}>
                      <strong style={{ fontSize: "16px" }}>
                        {"Staff / Senior Software Engineer \u00b7 Anthropic"}
                      </strong>
                      <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                        {"Ontario, Canada \u00b7 salary not stated"}
                      </span>
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#1B6236", background: "#E6F2EA", padding: "5px 9px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                      {"Visa support stated"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="p p3" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <p style={{ margin: "0", fontSize: "13px", fontWeight: "700", color: "#5A5A5A" }}>
                    {"STEP 3 \u00b7 UK VISA CHECK \u00b7 BACKEND ENGINEER III, MONZO"}
                  </p>
                  {" "}
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                    {" "}
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#E6F2EA", color: "#1B6236", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>
                        {"\u2713"}
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <strong style={{ fontSize: "15px" }}>
                          {"Advert offers sponsorship"}
                        </strong>
                        <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                          {"\u201cWe can sponsor visas\u201d and help to relocate to the UK"}
                        </span>
                      </span>
                    </li>
                    {" "}
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#E6F2EA", color: "#1B6236", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>
                        {"\u2713"}
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <strong style={{ fontSize: "15px" }}>
                          {"Likely occupation code SOC 2134 \u2013 degree level (RQF 6)"}
                        </strong>
                        <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                          {"Programmers and software development professionals"}
                        </span>
                      </span>
                    </li>
                    {" "}
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#E6F2EA", color: "#1B6236", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>
                        {"\u2713"}
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <strong style={{ fontSize: "15px" }}>
                          {"Salary above the \u00a341,700 general threshold"}
                        </strong>
                        <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                          {"Advert: \u00a385,000\u2013\u00a3110,000 a year (the occupation\u2019s going rate must also be met)"}
                        </span>
                      </span>
                    </li>
                    {" "}
                    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#FFF1D6", color: "#7A4F00", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>
                        {"?"}
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <strong style={{ fontSize: "15px" }}>
                          {"Your own details"}
                        </strong>
                        <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                          {"English level, start date and documents \u2013 you check these against GOV.UK"}
                        </span>
                      </span>
                    </li>
                    {" "}
                  </ul>
                  {" "}
                  <p style={{ margin: "0", display: "inline-flex", alignSelf: "flex-start", fontSize: "14px", fontWeight: "700", background: "#EEEBE7", color: "#141414", padding: "7px 12px", borderRadius: "8px" }}>
                    {"Result: No obvious warning signs found \u2013 not a guarantee of a visa"}
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "14px 28px", marginTop: "22px" }}>
            {" "}
            <div className="tsf-demo-steps" aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: "16px" }}>
              <div className="s s1">
                <i />
                <span>
                  {"Search"}
                </span>
              </div>
              <div className="s s2">
                <i />
                <span>
                  {"Jobs"}
                </span>
              </div>
              <div className="s s3">
                <i />
                <span>
                  {"Visa check"}
                </span>
              </div>
            </div>
            {" "}
            <button type="button" className="tsf-demo-pause" onClick={v.toggleDemo} style={{ border: "1.5px solid #D6D2CD", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "14px", padding: "7px 14px", borderRadius: "999px", cursor: "pointer" }}>
              {v.demoBtn}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "10px" }}>
          <Link href="/jobs" onClick={v.go.it} style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "14px 24px", borderRadius: "10px" }}>
            {"Start free search \u2192"}
          </Link>
          <Link href="/checks" style={{ border: "1.5px solid #D6D2CD", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "13px 22px", borderRadius: "10px" }}>
            {"Check a UK job or offer"}
          </Link>
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A", maxWidth: "720px" }}>
          {"Demo uses a real advert reviewed on 10 Nov 2026; adverts change, so check the live job. Salary thresholds and occupation rules are from GOV.UK and can change. General information, not immigration advice."}
        </p>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="where-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 0", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {" "}
            <h2 id="where-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", letterSpacing: "-0.01em" }}>
              {"Where do you want to work?"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#5A5A5A", fontSize: "17px" }}>
              {"24 countries, each with its own visa routes, salary rules and timelines. Start with the one that fits you."}
            </p>
            {" "}
          </div>
          {" "}
          <Link href="/quiz" style={{ fontWeight: "700", padding: "10px 0" }}>
            {"Not sure? Take the 1-minute quiz \u2192"}
          </Link>
          {" "}
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
          {" "}
          {(v.countries || []).map((c: any, c_i: number) => (
            <Fragment key={c_i}>
              {" "}
              <a href={c.href} style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E0DCD7", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  {" "}
                  <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "14px" }}>
                    {c.code}
                  </span>
                  {" "}
                  <span style={{ fontWeight: "800", fontSize: "19px" }}>
                    {c.name}
                  </span>
                  {" "}
                </div>
                {" "}
                {c.stJobs ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: "800", color: "#FFFFFF", background: "#CD2C24", padding: "3px 9px", borderRadius: "999px" }}>
                      {"Jobs available"}
                    </span>
                  </>
                ) : null}
                {" "}
                {c.stGuide ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: "800", color: "#141414", background: "#EEEBE7", padding: "3px 9px", borderRadius: "999px" }}>
                      {"Country guide available"}
                    </span>
                  </>
                ) : null}
                {" "}
                {c.stSoon ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: "800", color: "#5A5A5A", border: "1.5px dashed #C9C4BE", padding: "2px 9px", borderRadius: "999px" }}>
                      {"Coming soon"}
                    </span>
                  </>
                ) : null}
                {" "}
                <span style={{ fontSize: "15px", color: "#3D3D3D", minHeight: "44px" }}>
                  {c.line}
                </span>
                {" "}
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #EEEBE7", paddingTop: "12px", fontSize: "13px" }}>
                  <span style={{ color: "#5A5A5A" }}>
                    {"Jobs without a degree"}
                  </span>
                  <span style={{ fontWeight: "700" }}>
                    {c.nodeg}
                  </span>
                </span>
                {" "}
              </a>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <h3 style={{ margin: "0", fontSize: "18px" }}>
            {"More destinations "}
            <span style={{ fontWeight: "500", color: "#5A5A5A", fontSize: "15px" }}>
              {"\u00b7 Gulf, Europe and Asia-Pacific \u00b7 full guides coming soon"}
            </span>
          </h3>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"BH"}
              </span>
              {"Bahrain"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"CZ"}
              </span>
              {"Czechia"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"DK"}
              </span>
              {"Denmark"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"EE"}
              </span>
              {"Estonia"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"FI"}
              </span>
              {"Finland"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"JP"}
              </span>
              {"Japan"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"KW"}
              </span>
              {"Kuwait"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"MT"}
              </span>
              {"Malta"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"NZ"}
              </span>
              {"New Zealand"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"OM"}
              </span>
              {"Oman"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"QA"}
              </span>
              {"Qatar"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"SA"}
              </span>
              {"Saudi Arabia"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"SG"}
              </span>
              {"Singapore"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"SK"}
              </span>
              {"Slovakia"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"SI"}
              </span>
              {"Slovenia"}
            </Link>
            <Link href="/countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "1px solid #E0DCD7", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 6px", color: "#141414", textDecoration: "none", fontWeight: "600", fontSize: "15px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                {"AE"}
              </span>
              {"United Arab Emirates"}
            </Link>
          </div>
          {" "}
        </div>
        {" "}
        <Link href="/jobs-without-a-degree" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", background: "#FAF8F6", border: "1px solid #E0DCD7", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "12px 18px", borderRadius: "10px" }}>
          {"See all routes for jobs without a degree \u2192"}
        </Link>
        {" "}
      </section>
      {" "}
      {" "}
      {" "}
      <section aria-labelledby="types-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 0", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {" "}
          <h2 id="types-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", letterSpacing: "-0.01em" }}>
            {"Find work in your field"}
          </h2>
          {" "}
          <p style={{ margin: "0", color: "#5A5A5A", fontSize: "17px" }}>
            {"Sectors with current jobs come first. Each job shows what's needed and what the advert says about visa support."}
          </p>
          {" "}
        </div>
        {" "}
        <div className="tsf-types" style={{ display: "grid", gap: "14px" }}>
          {" "}
          <Link href="/jobs" onClick={v.go.teaching} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/58d74b439d65d2dc817a29b6c03b862f.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.teaching ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.teaching}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Teaching and education"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.hotel} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/903d42c9a918194674c168d21f350714.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.hotel ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.hotel}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Hospitality and hotels"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.chef} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/f40d5ef9c4d4c48a21aaa646a59614c3.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.chef ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.chef}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Chefs and kitchen"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.it} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/508898af1750dc252aeaead7646c84b8.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.it ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.it}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"IT and technology"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.nurse} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/13b143dd9c6c7430d5aa8456d14ef5a8.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.nurse ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.nurse}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Healthcare and therapy"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.office} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/8d1cf2785b45b245526f00b137941a14.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.office ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.office}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Office and administration"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.carer} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/e3334014eb265c5ecae3798429c771a5.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.carer ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.carer}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Care work"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.construction} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/24e03864ea509c5a5cdc5bd1e83bdb31.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.construction ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.construction}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Construction"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.warehouse} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/f9f3740ea3c2dced6f29e93b27e54418.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.warehouse ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.warehouse}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Warehouse and logistics"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
          <Link href="/jobs" onClick={v.go.farming} style={{ position: "relative", display: "block", borderRadius: "16px", overflow: "hidden", aspectRatio: "4 / 3", textDecoration: "none", background: "#E8E5E1" }}>
            {" "}
            <img src="/d/b6623a2372ae3ba84ae813d88b1390e7.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {" "}
            <span style={{ position: "absolute", inset: "0", background: "linear-gradient(0deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.15) 50%, rgba(9,13,22,0) 70%)" }} />
            {" "}
            {v.has.farming ? (
              <>
                <span style={{ position: "absolute", top: "12px", left: "12px", background: "#FFFFFF", color: "#141414", fontSize: "12px", fontWeight: "800", padding: "4px 9px", borderRadius: "999px" }}>
                  {v.n.farming}
                </span>
              </>
            ) : null}
            {" "}
            <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", color: "#FFFFFF", fontWeight: "700", fontSize: "17px", lineHeight: "1.25" }}>
              {"Farming and seasonal work"}
              <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#CD2C24", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", flex: "none" }}>
                {"\u2192"}
              </span>
            </span>
            {" "}
          </Link>
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
          <p style={{ margin: "0", color: "#5A5A5A", fontSize: "14px" }}>
            {"Pictures illustrate each sector. They are not photos of employers, staff or candidates."}
          </p>
          <Link href="/jobs" onClick={v.go.all} style={{ fontWeight: "700", color: "#B3241D" }}>
            {"View all sectors \u2192"}
          </Link>
        </div>
        {" "}
      </section>
      {" "}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 40px", display: "flex", flexDirection: "column", gap: "24px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", letterSpacing: "-0.01em" }}>
              {"Latest jobs abroad"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#5A5A5A", fontSize: "17px", maxWidth: "720px" }}>
              {"Each job shows its country, salary, requirements, source, closing date and one sponsorship label, plus who can apply and what isn't confirmed yet."}
            </p>
            {" "}
          </div>
          {" "}
          <Link href="/jobs" style={{ fontWeight: "700", padding: "10px 0" }}>
            {"View all jobs \u2192"}
          </Link>
          {" "}
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", color: "#1B4A2E", background: "#E6F2EA", borderRadius: "10px", padding: "12px 16px" }}>
          {(v.reviewedLine || "Live listings (date shown on each job).") + " Apply opens the employer's original website. Jobs are hidden automatically after their closing date; jobs with no closing date are re-checked weekly."}
        </p>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
          {" "}
          {(v.latest || []).map((j: any, j_i: number) => (
            <Fragment key={j_i}>
              {" "}
              <article style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                  {" "}
                  <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.08em", color: "#1B6236", border: "1.5px solid #9CCBAF", padding: "3px 8px", borderRadius: "5px" }}>
                    {"LIVE LISTING"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "11px", fontWeight: "800", color: "#FFFFFF", background: "#141414", padding: "4px 8px", borderRadius: "5px", letterSpacing: "0.04em" }}>
                    {j.cc}
                  </span>
                  {" "}
                </div>
                {" "}
                {j.stated ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#1B6236", background: "#E6F2EA", padding: "4px 9px", borderRadius: "6px" }}>
                      {"\u2713 Visa support stated"}
                    </span>
                  </>
                ) : null}
                {" "}
                {j.restricted ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#9A2A1F", background: "#FCE8E6", padding: "4px 9px", borderRadius: "6px" }}>
                      {"! Restricted eligibility"}
                    </span>
                  </>
                ) : null}
                {" "}
                {j.unconf ? (
                  <>
                    <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#7A4F00", background: "#FFF1D6", padding: "4px 9px", borderRadius: "6px" }}>
                      {"? Visa support not stated"}
                    </span>
                  </>
                ) : null}
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {" "}
                  <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.3" }}>
                    {j.title}
                  </h3>
                  {" "}
                  <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                    <strong style={{ color: "#141414" }}>
                      {j.emp}
                    </strong>
                    {" \u00b7 "}{j.place}
                  </p>
                  {" "}
                  <p style={{ margin: "2px 0 0", fontSize: "12px", fontWeight: "800", letterSpacing: "0.04em", color: "#141414" }}>
                    {j.route}
                  </p>
                  {" "}
                </div>
                {" "}
                <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "96px minmax(0, 1fr)", gap: "6px 10px", fontSize: "14px" }}>
                  {" "}
                  <dt style={{ color: "#5A5A5A" }}>
                    {"Salary"}
                  </dt>
                  <dd style={{ margin: "0", fontWeight: "600" }}>
                    {j.pay}
                  </dd>
                  {" "}
                  <dt style={{ color: "#5A5A5A" }}>
                    {"Requirements"}
                  </dt>
                  <dd style={{ margin: "0" }}>
                    {j.req}
                  </dd>
                  {" "}
                  <dt style={{ color: "#5A5A5A" }}>
                    {"Source"}
                  </dt>
                  <dd style={{ margin: "0" }}>
                    {j.src}
                  </dd>
                  {" "}
                  <dt style={{ color: "#5A5A5A" }}>
                    {"Closes"}
                  </dt>
                  <dd style={{ margin: "0" }}>
                    {j.closes}
                  </dd>
                  {" "}
                  <dt style={{ color: "#5A5A5A" }}>
                    {"Last reviewed"}
                  </dt>
                  <dd style={{ margin: "0" }}>
                    {j.checked}
                  </dd>
                  {" "}
                </dl>
                {" "}
                <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D", background: "#FAF8F6", borderLeft: "3px solid #141414", borderRadius: "4px", padding: "10px 12px" }}>
                  <strong>
                    {j.noteHead}
                  </strong>
                  {" "}{j.note}
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto", paddingTop: "4px" }}>
                  {" "}
                  {j.hasUrl ? (
                    <>
                      <a href={j.url} target="_blank" rel="noopener" onClick={j.onApply} style={{ flex: "1 1 200px", textAlign: "center", background: "#141414", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "11px", borderRadius: "8px" }}>
                        {"Apply on original website \u2197"}
                      </a>
                    </>
                  ) : null}
                  {" "}
                  {j.noUrl ? (
                    <>
                      <button type="button" disabled aria-disabled="true" style={{ flex: "1 1 200px", border: "1.5px dashed #C9C4BE", background: "#F4F1ED", color: "#6B6B6B", borderRadius: "8px", minHeight: "44px", fontWeight: "600", cursor: "not-allowed" }}>
                        {"Link to be added"}
                      </button>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                <p style={{ margin: "0", fontSize: "12px", color: "#5A5A5A" }}>
                  {"Opens the employer's original website in a new tab. Applying is free."}
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "6px 14px", fontSize: "14px" }}>
                  <Link href="/checks" style={{ fontWeight: "700" }}>
                    {"Check this job or offer \u2192"}
                  </Link>
                  <Link href="/report-scam" style={{ color: "#5A5A5A" }}>
                    {"Report this job"}
                  </Link>
                </div>
                {" "}
              </article>
              {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 80px" }}>
        {" "}
        <div style={{ background: "#FAF8F6", border: "1px solid #E8E5E1", borderRadius: "18px", padding: "40px", display: "flex", flexWrap: "wrap", gap: "40px" }}>
          {" "}
          <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.15" }}>
              {"What our visa labels mean"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D", fontSize: "17px", lineHeight: "1.6" }}>
              {"Each job has one label, based only on the original advert's wording, which we show on the job. It isn't a decision about your visa."}
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "2 1 520px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#1B6236", background: "#E6F2EA", padding: "5px 10px", borderRadius: "6px" }}>
                {"\u2713 Visa support stated"}
              </span>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"The advert clearly says the employer will support a work visa. You still need to meet the visa rules."}
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#9A2A1F", background: "#FCE8E6", padding: "5px 10px", borderRadius: "6px" }}>
                {"! Restricted eligibility"}
              </span>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"Visa support is offered only to certain people, for example those already in the country. Read \"Who can apply\" first."}
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#7A4F00", background: "#FFF1D6", padding: "5px 10px", borderRadius: "6px" }}>
                {"? Visa support not stated"}
              </span>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"The advert says nothing about visas. We don't list these today; if we ever do, they'll carry this label. A sponsor licence alone doesn't count as visa support."}
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#3D3D3D", background: "#ECEAE7", padding: "5px 10px", borderRadius: "6px" }}>
                {"Existing right to work required"}
              </span>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"The advert says you must already have the right to work there. No visa support. Not listed on The Sponsor Finder."}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="inuk-h" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px" }}>
        {" "}
        <div style={{ border: "1px solid #E8E5E1", borderRadius: "18px", padding: "36px", display: "flex", flexDirection: "column", gap: "22px", background: "#FFFFFF" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "760px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#B3241D" }}>
              {"ALREADY IN THE UK?"}
            </span>
            {" "}
            <h2 id="inuk-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(26px, 3vw, 34px)", lineHeight: "1.15" }}>
              {"Find a sponsored job and switch your visa"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D", fontSize: "17px" }}>
              {"Every UK job on The Sponsor Finder shows whether people already in the UK can apply, and who exactly is eligible."}
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ background: "#FAF8F6", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <p style={{ margin: "0", fontWeight: "800", fontSize: "18px" }}>
                {"Skilled Worker \u2192 new Skilled Worker job"}
              </p>
              {" "}
              <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                {"Changing employer? Your new employer must be a licensed sponsor and give you a new Certificate of Sponsorship. You then apply to update your visa from inside the UK."}
              </p>
              {" "}
              <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                {"If you were first sponsored before 22 July 2025, you may still move to some roles below degree level (for example some hospitality jobs). If not, the new job usually needs to be degree level (RQF 6)."}
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FAF8F6", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <p style={{ margin: "0", fontWeight: "800", fontSize: "18px" }}>
                {"Graduate visa (PSW) \u2192 Skilled Worker"}
              </p>
              {" "}
              <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                {"You can usually switch from inside the UK if you get a sponsored job that meets the Skilled Worker rules. Apply before your Graduate visa ends."}
              </p>
              {" "}
              <p style={{ margin: "0", color: "#3D3D3D", fontSize: "15px" }}>
                {"Most jobs need to be degree level (RQF 6) and meet the salary rules. Jobs \u201crestricted\u201d to people who already held a Skilled Worker visa are not open to you."}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
            {" "}
            <Link href="/jobs?who=inuk" onClick={v.go.inuk} style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "13px 22px", borderRadius: "10px" }}>
              {"See UK jobs for people already in the UK \u2192"}
            </Link>
            {" "}
            <a href="https://www.gov.uk/skilled-worker-visa" style={{ fontWeight: "600" }}>
              {"Official Skilled Worker rules (GOV.UK) \u2197"}
            </a>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
            {"General information, not immigration advice. Rules changed on 22 July 2025 and can change again \u2013 check GOV.UK or a regulated adviser (IAA) about your own case."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="direct-h" style={{ background: "#0B101A", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "760px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
              {"WHY APPLY DIRECT"}
            </span>
            {" "}
            <h2 id="direct-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.6vw, 40px)", lineHeight: "1.12" }}>
              {"Skip the middleman. Keep your money."}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", color: "#D5D8DE" }}>
              {"Too many people pay lakhs to unregistered agents \u2013 sometimes for jobs that don't exist. We show you real adverts from genuine employers so you can apply to them yourself, for free."}
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px", color: "#FFB4AE" }}>
                {"Unregistered agent"}
              </h3>
              {" "}
              <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", color: "#D5D8DE" }}>
                <li>
                  {"Asks for large fees before you see an offer"}
                </li>
                <li>
                  {"Won't name the employer or show the advert"}
                </li>
                <li>
                  {"Promises a \"guaranteed\" visa"}
                </li>
                <li>
                  {"Talks only on WhatsApp, pushes you to pay today"}
                </li>
              </ul>
              {" "}
            </div>
            {" "}
            <div style={{ background: "#FFFFFF", color: "#141414", borderRadius: "16px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px", color: "#1B6236" }}>
                {"The Sponsor Finder"}
              </h3>
              {" "}
              <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", color: "#3D3D3D" }}>
                <li>
                  {"Applying is free \u2013 always"}
                </li>
                <li>
                  {"Every job links to the employer's original advert"}
                </li>
                <li>
                  {"Clear visa label, closing date and date we checked it"}
                </li>
                <li>
                  {"Free tool to check any offer you receive"}
                </li>
              </ul>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {" "}
            <Link href="/jobs" style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "14px 22px", borderRadius: "10px" }}>
              {"Search jobs abroad"}
            </Link>
            {" "}
            <Link href="/going-abroad-from-india" style={{ border: "1.5px solid #FFFFFF", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "13px 22px", borderRadius: "10px" }}>
              {"Going abroad from India? Read this first"}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="check-h" style={{ borderTop: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexDirection: "column", gap: "36px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
            {" "}
            <div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#CD2C24" }}>
                {"CHECK MY SPONSORSHIP"}
              </span>
              {" "}
              <h2 id="check-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", lineHeight: "1.1", letterSpacing: "-0.01em" }}>
                {"Check before you pay or share your details"}
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3D3D3D", maxWidth: "680px" }}>
                {"Review a job, offer or CoS for warning signs and request employer confirmation. You get a private report showing what was checked, the evidence behind each finding and what's still unknown."}
              </p>
              {" "}
            </div>
            {" "}
            <Link href="/checks" style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 26px", borderRadius: "10px" }}>
              {"Start a check"}
            </Link>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
            {" "}
            <Link href="/checks" style={{ textDecoration: "none", color: "#141414", border: "1px solid #E0DCD7", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#FFFFFF" }}>
              {" "}
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px" }}>
                {"A job advert"}
              </h3>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"Is the employer on the sponsor register, and does this vacancy really exist?"}
              </p>
              {" "}
            </Link>
            {" "}
            <Link href="/checks" style={{ textDecoration: "none", color: "#141414", border: "1px solid #E0DCD7", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#FFFFFF" }}>
              {" "}
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6l8 6 8-6" />
                <rect x="3" y="5" width="18" height="14" rx="2" />
              </svg>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px" }}>
                {"An offer letter"}
              </h3>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"Do the names, pay and dates match, and did the employer actually issue it?"}
              </p>
              {" "}
            </Link>
            {" "}
            <Link href="/checks" style={{ textDecoration: "none", color: "#141414", border: "1px solid #E0DCD7", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#FFFFFF" }}>
              {" "}
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px" }}>
                {"A Certificate of Sponsorship"}
              </h3>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"Compare your CoS with your other documents and ask the sponsor to confirm it."}
              </p>
              {" "}
            </Link>
            {" "}
            <Link href="/checks" style={{ textDecoration: "none", color: "#141414", border: "1px solid #E0DCD7", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#FFFFFF" }}>
              {" "}
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.5-.6-3.1-1.6M12 6v2M12 16.4v1.6" />
              </svg>
              {" "}
              <h3 style={{ margin: "0", fontSize: "19px" }}>
                {"A recruiter or payment request"}
              </h3>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
                {"Is this recruiter authorised, and is the fee they're asking for allowed?"}
              </p>
              {" "}
            </Link>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A", maxWidth: "860px" }}>
            {"Screening doesn't guarantee authenticity, employment or a visa. We never ask for bank logins, card numbers or SMS codes, and you don't need to upload a passport."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section style={{ borderTop: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", letterSpacing: "-0.01em" }}>
            {"How it works"}
          </h2>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
            {" "}
            <ol style={{ flex: "1 1 520px", minWidth: "0", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "32px" }}>
              {" "}
              <li style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "3px solid #CD2C24", paddingTop: "20px" }}>
                {" "}
                <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "15px", color: "#CD2C24" }}>
                  {"01"}
                </span>
                {" "}
                <h3 style={{ margin: "0", fontSize: "20px" }}>
                  {"Search jobs"}
                </h3>
                {" "}
                <p style={{ margin: "0", color: "#3D3D3D" }}>
                  {"Search by job title, location, sector, salary and sponsorship status. No account needed."}
                </p>
                {" "}
              </li>
              {" "}
              <li style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "3px solid #141414", paddingTop: "20px" }}>
                {" "}
                <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "15px", color: "#141414" }}>
                  {"02"}
                </span>
                {" "}
                <h3 style={{ margin: "0", fontSize: "20px" }}>
                  {"Check the sponsorship status"}
                </h3>
                {" "}
                <p style={{ margin: "0", color: "#3D3D3D" }}>
                  {"Every vacancy shows a visa label, the source, the date we checked it and the closing date."}
                </p>
                {" "}
              </li>
              {" "}
              <li style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "3px solid #141414", paddingTop: "20px" }}>
                {" "}
                <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "15px", color: "#141414" }}>
                  {"03"}
                </span>
                {" "}
                <h3 style={{ margin: "0", fontSize: "20px" }}>
                  {"Research the employer "}
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#FFFFFF", background: "#141414", padding: "3px 7px", borderRadius: "4px", verticalAlign: "middle" }}>
                    {"PRO"}
                  </span>
                </h3>
                {" "}
                <p style={{ margin: "0", color: "#3D3D3D" }}>
                  {"Licence details are free. Pro adds sponsorship history and hiring activity for each employer."}
                </p>
                {" "}
              </li>
              {" "}
              <li style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "3px solid #141414", paddingTop: "20px" }}>
                {" "}
                <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "15px", color: "#141414" }}>
                  {"04"}
                </span>
                {" "}
                <h3 style={{ margin: "0", fontSize: "20px" }}>
                  {"Apply with better information"}
                </h3>
                {" "}
                <p style={{ margin: "0", color: "#3D3D3D" }}>
                  {"Save jobs, set alerts and track your applications from Saved through to Offer."}
                </p>
                {" "}
              </li>
              {" "}
            </ol>
            {" "}
            <div style={{ flex: "1 1 380px", minWidth: "0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              {" "}
              <img src="/d/1b6651058ebe78e539d7793b98f87398.jpg" alt="A young man researching jobs on a laptop at home" loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "16px", display: "block" }} />
              {" "}
              <img src="/d/69781476d8f23133774ff2040b5db407.jpg" alt="A young woman with a suitcase looking out of an airport window" loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "30% 50%", borderRadius: "16px", display: "block", marginTop: "36px" }} />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section style={{ background: "#141414", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
          {" "}
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
              {"UK EMPLOYER RESEARCH"}
            </span>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", lineHeight: "1.12" }}>
              {"Know who you're applying to"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#D4D4D4" }}>
              {"Every employer profile shows its official licence details from the Home Office register, its website and its current vacancies. Our own scores are clearly labelled, with the data period and method behind them."}
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#A8A8A8" }}>
              {"Scores are not the probability of getting a job or a visa. Past Certificates of Sponsorship don't mean there are open vacancies now."}
            </p>
            {" "}
            <Link href="/search" style={{ alignSelf: "flex-start", marginTop: "8px", border: "1.5px solid #FFFFFF", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "13px 20px", borderRadius: "8px" }}>
              {"Find employers"}
            </Link>
            {" "}
          </div>
          {" "}
          <article aria-label="Example Employer \u2013 fictional demonstration" style={{ flex: "1 1 460px", minWidth: "0", background: "#FFFFFF", color: "#141414", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {" "}
                <h3 style={{ margin: "0", fontSize: "21px" }}>
                  {"Example Employer"}
                </h3>
                {" "}
                <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
                  {"Fictional demonstration. This example shows how employer research works. It does not represent a real employer or vacancy."}
                </p>
                {" "}
              </div>
              {" "}
              <Link href="/search" style={{ fontSize: "14px", fontWeight: "600", padding: "6px 0" }}>
                {"View profile \u2192"}
              </Link>
              {" "}
            </div>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px" }}>
                {" "}
                <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", color: "#5A5A5A", letterSpacing: "0.04em" }}>
                  {"LICENCE STATUS"}
                </p>
                {" "}
                <p style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "700" }}>
                  {"From official register"}
                </p>
                {" "}
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#5A5A5A" }}>
                  {"Shown for real employers only"}
                </p>
                {" "}
              </div>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px" }}>
                {" "}
                <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", color: "#5A5A5A", letterSpacing: "0.04em" }}>
                  {"OUR SUMMARY"}
                </p>
                {" "}
                <p style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "700" }}>
                  {"Example"}
                </p>
                {" "}
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#5A5A5A" }}>
                  {"The Sponsor Finder rating, not official"}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", gap: "0", borderTop: "1px solid #E8E5E1" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderBottom: "1px solid #E8E5E1" }}>
                <dt style={{ color: "#3D3D3D" }}>
                  {"Example hiring activity"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {"Shown as a level"}
                </dd>
              </div>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderBottom: "1px solid #E8E5E1" }}>
                <dt style={{ color: "#3D3D3D" }}>
                  {"Data period"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {"Always stated"}
                </dd>
              </div>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderBottom: "1px solid #E8E5E1" }}>
                <dt style={{ color: "#3D3D3D" }}>
                  {"Our scores"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {"Labelled, with method"}
                </dd>
              </div>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0" }}>
                <dt style={{ color: "#3D3D3D" }}>
                  {"Current vacancies"}
                </dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {"Linked when live jobs exist"}
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
            <Link href="/search" style={{ fontSize: "14px", fontWeight: "600" }}>
              {"How we calculate these scores"}
            </Link>
            {" "}
          </article>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section id="pricing" style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexDirection: "column", gap: "36px", alignItems: "center" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", textAlign: "center", alignItems: "center" }}>
          {" "}
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", letterSpacing: "-0.01em" }}>
            {"Simple, clear pricing"}
          </h2>
          {" "}
          <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "600px" }}>
            {"Searching jobs is free. Upgrade for deeper employer research. Cancel anytime."}
          </p>
          {" "}
        </div>
        {" "}
        <div role="group" aria-label="Billing option" style={{ display: "flex", gap: "4px", background: "#F1EEEA", padding: "5px", borderRadius: "12px" }}>
          {" "}
          {v.monthly ? (
            <>
              {" "}
              <button type="button" aria-pressed="true" onClick={v.pickMonthly} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                {"Monthly"}
              </button>
              {" "}
              <button type="button" aria-pressed="false" onClick={v.pickPass} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                {"3-month pass"}
              </button>
              {" "}
            </>
          ) : null}
          {" "}
          {v.pass ? (
            <>
              {" "}
              <button type="button" aria-pressed="false" onClick={v.pickMonthly} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                {"Monthly"}
              </button>
              {" "}
              <button type="button" aria-pressed="true" onClick={v.pickPass} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "15px", padding: "11px 22px", borderRadius: "8px", minHeight: "44px", cursor: "pointer" }}>
                {"3-month pass"}
              </button>
              {" "}
            </>
          ) : null}
          {" "}
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
          {"Prices in "}{v.curName}{". Our prices are set in pounds; US$ and \u20b9 are the exact equivalent at the day\u2019s exchange rate. Change currency at the top of the page."}
        </p>
        {" "}
        <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "20px", alignItems: "stretch" }}>
          {" "}
          <div style={{ border: "1px solid #E0DCD7", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "18px", background: "#FFFFFF" }}>
            {" "}
            <h3 style={{ margin: "0", fontSize: "20px" }}>
              {"Free"}
            </h3>
            {" "}
            <p style={{ margin: "0", display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "46px" }}>
                {"Free"}
              </span>
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A", minHeight: "42px" }}>
              {"Free forever. No card needed."}
            </p>
            {" "}
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Search all jobs and employers"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Sponsorship status on every vacancy"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Official licence details for each employer"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Save jobs and set job alerts"}
              </li>
              {" "}
            </ul>
            {" "}
            <Link href="/register" style={{ marginTop: "auto", textAlign: "center", border: "1.5px solid #141414", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "14px", borderRadius: "10px" }}>
              {"Start free"}
            </Link>
            {" "}
          </div>
          {" "}
          <div style={{ border: "2px solid #CD2C24", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "18px", background: "#FFFFFF", position: "relative" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: "0", fontSize: "20px" }}>
                {"Pro"}
              </h3>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#FFFFFF", background: "#CD2C24", padding: "4px 10px", borderRadius: "999px" }}>
                {"Most popular"}
              </span>
            </div>
            {" "}
            <p style={{ margin: "0", display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "46px" }}>
                {v.proPrice}
              </span>
              <span style={{ color: "#5A5A5A" }}>
                {v.unit}
              </span>
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A", minHeight: "42px" }}>
              {v.terms}
            </p>
            {" "}
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Everything in Free"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Employer sponsorship history (UK) and activity"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Strength and Opportunity score breakdowns"}
              </li>
              {" "}
              <li style={{ display: "flex", gap: "10px" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "3px" }}>
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {"Application tracker"}
              </li>
              {" "}
            </ul>
            {" "}
            <Link href={v.checkoutHref || "/checkout"} style={{ marginTop: "auto", textAlign: "center", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "14px", borderRadius: "10px" }}>
              {"Choose Pro"}
            </Link>
            {" "}
          </div>
          {" "}
          <div style={{ border: "1px solid #E0DCD7", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "14px", background: "#141414", color: "#FFFFFF" }}>
            {" "}
            <h3 style={{ margin: "0", fontSize: "20px" }}>
              {"For employers"}
            </h3>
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
        <p style={{ margin: "0", textAlign: "center", fontSize: "14px", color: "#5A5A5A", maxWidth: "720px" }}>
          {"Secure checkout. You'll see the full amount, any tax and your renewal or expiry date before you pay. No plan includes or guarantees a job, interview or visa. Monthly plans renew until you cancel; passes never renew. "}
          <Link href="/pricing">
            {"See exact terms"}
          </Link>
          {"."}
        </p>
        {" "}
      </section>
      {" "}
      {" "}
      <section id="help" style={{ background: "#FAF8F6", borderTop: "1px solid #E8E5E1", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
          {" "}
          <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "36px", letterSpacing: "-0.01em" }}>
              {"Questions, answered"}
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#3D3D3D", fontSize: "17px" }}>
              {"Can't find what you need? Email "}
              <a href="mailto:support@thesponsorfinder.com">{"support@thesponsorfinder.com"}</a>
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #DDD8D2" }}>
            {" "}
            <details style={{ borderBottom: "1px solid #DDD8D2", padding: "20px 0" }} open>
              {" "}
              <summary style={{ fontWeight: "700", fontSize: "17px" }}>
                {"Where does your information come from?"}
              </summary>
              {" "}
              <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
                {"Employer licence details come from the Home Office Register of Licensed Sponsors, published under the Open Government Licence v3.0. Each vacancy links to its original advert and shows when we last checked it."}
              </p>
              {" "}
            </details>
            {" "}
            <details style={{ borderBottom: "1px solid #DDD8D2", padding: "20px 0" }}>
              {" "}
              <summary style={{ fontWeight: "700", fontSize: "17px" }}>
                {"If an employer has a sponsor licence, will they sponsor me?"}
              </summary>
              {" "}
              <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
                {"Not necessarily. A licence means they can sponsor, not that every role is sponsored. Check the vacancy's sponsorship label and confirm with the employer."}
              </p>
              {" "}
            </details>
            {" "}
            <details style={{ borderBottom: "1px solid #DDD8D2", padding: "20px 0" }}>
              {" "}
              <summary style={{ fontWeight: "700", fontSize: "17px" }}>
                {"What are SOC codes?"}
              </summary>
              {" "}
              <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
                {"SOC codes are UK job occupation codes. They decide which roles can be sponsored and the minimum salary that applies."}
              </p>
              {" "}
            </details>
            {" "}
            <details style={{ borderBottom: "1px solid #DDD8D2", padding: "20px 0" }}>
              {" "}
              <summary style={{ fontWeight: "700", fontSize: "17px" }}>
                {"How do I cancel?"}
              </summary>
              {" "}
              <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
                {"Cancel a monthly plan anytime from My Account. You keep access until the end of the period you've paid for. A 3-month pass simply expires and is never renewed automatically."}
              </p>
              {" "}
            </details>
            {" "}
            <details style={{ borderBottom: "1px solid #DDD8D2", padding: "20px 0" }}>
              {" "}
              <summary style={{ fontWeight: "700", fontSize: "17px" }}>
                {"I've found a wrong or expired listing"}
              </summary>
              {" "}
              <p style={{ margin: "10px 0 0", color: "#3D3D3D" }}>
                {"Use \"Report this listing\" on the job page to flag incorrect details, an expired job or suspected fraud. Our team reviews every report."}
              </p>
              {" "}
            </details>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px 0", display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {" "}
        <Link href="/testimonials" style={{ flex: "1 1 460px", minWidth: "0", textDecoration: "none", color: "#FFFFFF", background: "#141414", borderRadius: "18px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
            {"CANDIDATE STORIES"}
          </span>
          {" "}
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.15" }}>
            {"Hear from people who found their sponsored role"}
          </span>
          {" "}
          <span style={{ fontSize: "16px", color: "#D4D4D4" }}>
            {"Real experiences, shared with permission."}
          </span>
          {" "}
          <span style={{ marginTop: "auto", fontWeight: "700" }}>
            {"Read their stories \u2192"}
          </span>
          {" "}
        </Link>
        {" "}
        <Link href="/blog" style={{ flex: "1 1 460px", minWidth: "0", textDecoration: "none", color: "#141414", background: "#FAF8F6", border: "1px solid #E8E5E1", borderRadius: "18px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {" "}
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#CD2C24" }}>
            {"GUIDES AND NEWS"}
          </span>
          {" "}
          <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.15" }}>
            {"Plain-English guides to UK visa sponsorship"}
          </span>
          {" "}
          <span style={{ fontSize: "16px", color: "#3D3D3D" }}>
            {"Spotting job scams, understanding CoS, finding sponsored roles."}
          </span>
          {" "}
          <span style={{ marginTop: "auto", fontWeight: "700", color: "#CD2C24" }}>
            {"Visit the blog \u2192"}
          </span>
          {" "}
        </Link>
        {" "}
      </section>
      {" "}
      {" "}
      {" "}
      <section id="alerts" aria-labelledby="alerts-h" style={{ background: "#CD2C24", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "32px 48px", alignItems: "center" }}>
          {" "}
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FFD9D6" }}>
              {"JOB ALERTS \u00b7 OPENING AT LAUNCH"}
            </span>
            {" "}
            <h2 id="alerts-h" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.4vw, 40px)", lineHeight: "1.1", letterSpacing: "-0.01em" }}>
              {"Be first to hear about new jobs abroad."}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", color: "#FFE9E7", maxWidth: "520px" }}>
              {"Soon you'll be able to choose countries and sectors and get new checked vacancies by email. Free, with an unsubscribe link in every alert."}
            </p>
            {" "}
          </div>
          {" "}
          <form aria-label="Job alerts" style={{ flex: "1 1 420px", minWidth: "0", background: "#FFFFFF", color: "#141414", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 16px 40px rgba(0,0,0,0.18)" }}>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {" "}
              <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="al-c" style={{ fontSize: "14px", fontWeight: "600" }}>
                  {"Country"}
                </label>
                <select id="al-c" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", background: "#FFFFFF" }}>
                  <option>
                    {"All 24 countries"}
                  </option>
                  <option>
                    {"Australia"}
                  </option>
                  <option>
                    {"Bahrain"}
                  </option>
                  <option>
                    {"Canada"}
                  </option>
                  <option>
                    {"Croatia"}
                  </option>
                  <option>
                    {"Czechia"}
                  </option>
                  <option>
                    {"Denmark"}
                  </option>
                  <option>
                    {"Estonia"}
                  </option>
                  <option>
                    {"Finland"}
                  </option>
                  <option>
                    {"Germany"}
                  </option>
                  <option>
                    {"Ireland"}
                  </option>
                  <option>
                    {"Japan"}
                  </option>
                  <option>
                    {"Kuwait"}
                  </option>
                  <option>
                    {"Malta"}
                  </option>
                  <option>
                    {"New Zealand"}
                  </option>
                  <option>
                    {"Oman"}
                  </option>
                  <option>
                    {"Poland"}
                  </option>
                  <option>
                    {"Qatar"}
                  </option>
                  <option>
                    {"Romania"}
                  </option>
                  <option>
                    {"Saudi Arabia"}
                  </option>
                  <option>
                    {"Singapore"}
                  </option>
                  <option>
                    {"Slovakia"}
                  </option>
                  <option>
                    {"Slovenia"}
                  </option>
                  <option>
                    {"United Arab Emirates"}
                  </option>
                  <option>
                    {"United Kingdom"}
                  </option>
                </select>
              </div>
              {" "}
              <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="al-j" style={{ fontSize: "14px", fontWeight: "600" }}>
                  {"Job type"}
                </label>
                <input id="al-j" type="text" placeholder="e.g. cook, nurse, welder" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="al-e" style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Email address"}
              </label>
              <input id="al-e" type="text" placeholder="you@example.com" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            </div>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px" }}>
              <input type="checkbox" style={{ width: "20px", height: "20px", marginTop: "2px", accentColor: "#CD2C24" }} />
              {"I agree to receive job alert emails. I can unsubscribe at any time."}
            </label>
            <button type="button" disabled style={{ border: "0", background: "#8A8580", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", minHeight: "50px", borderRadius: "10px", cursor: "not-allowed" }}>
              {"Job alerts open at launch"}
            </button>
            {" "}
            <p style={{ margin: "0", fontSize: "12px", color: "#5A5A5A" }}>
              {"We'll only use this to send alerts. Unsubscribe in one tap. See our "}
              <Link href="/privacy">
                {"privacy policy"}
              </Link>
              {"."}
            </p>
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {" "}
      <section aria-labelledby="help-ts" style={{ background: "#0B101A", color: "#FFFFFF" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "780px" }}>
            {" "}
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#FF8A82" }}>
              {"WANT MORE HELP?"}
            </span>
            {" "}
            <h2 id="help-ts" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: "1.12" }}>
              {"Recruitment support and training from TalentSponsor Global"}
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", color: "#D5D8DE" }}>
              {"The Sponsor Finder is a job-search platform \u2013 we don't recruit. If you'd like extra help, our sister company TalentSponsor Global offers it as a separate service on its own website."}
            </p>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
            {" "}
            <a href="https://talentsponsor.co.uk/#candidates" target="_blank" rel="noopener" style={{ textDecoration: "none", color: "#FFFFFF", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontWeight: "800", fontSize: "18px" }}>
                {"Recruitment support"}
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#D5D8DE" }}>
                {"Register your background to be considered for matching roles. Free for candidates."}
              </span>
              {" "}
              <span style={{ marginTop: "auto", paddingTop: "6px", fontWeight: "700", color: "#FF8A82" }}>
                {"Register with TalentSponsor \u2197"}
              </span>
              {" "}
            </a>
            {" "}
            <a href="https://talentsponsor.co.uk/#career-services" target="_blank" rel="noopener" style={{ textDecoration: "none", color: "#FFFFFF", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontWeight: "800", fontSize: "18px" }}>
                {"CV, interview and career coaching"}
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#D5D8DE" }}>
                {"Optional one-to-one coaching, mostly online. Prices confirmed in writing before you decide."}
              </span>
              {" "}
              <span style={{ marginTop: "auto", paddingTop: "6px", fontWeight: "700", color: "#FF8A82" }}>
                {"See career services \u2197"}
              </span>
              {" "}
            </a>
            {" "}
            <a href="https://talentsponsor.co.uk/#career-services" target="_blank" rel="noopener" style={{ textDecoration: "none", color: "#FFFFFF", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontWeight: "800", fontSize: "18px" }}>
                {"Training and workshops"}
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#D5D8DE" }}>
                {"Short online courses and workshops to prepare for work abroad."}
              </span>
              {" "}
              <span style={{ marginTop: "auto", paddingTop: "6px", fontWeight: "700", color: "#FF8A82" }}>
                {"See training \u2197"}
              </span>
              {" "}
            </a>
            {" "}
            <a href="https://talentsponsor.co.uk/#employers" target="_blank" rel="noopener" style={{ textDecoration: "none", color: "#FFFFFF", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ fontWeight: "800", fontSize: "18px" }}>
                {"For employers"}
              </span>
              {" "}
              <span style={{ fontSize: "15px", color: "#D5D8DE" }}>
                {"Employers who want help hiring can ask TalentSponsor about recruitment services."}
              </span>
              {" "}
              <span style={{ marginTop: "auto", paddingTop: "6px", fontWeight: "700", color: "#FF8A82" }}>
                {"Employer recruitment \u2197"}
              </span>
              {" "}
            </a>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", color: "#A8A8A8", maxWidth: "860px" }}>
            {"Optional and separate. You never need TalentSponsor Global to apply for a job on The Sponsor Finder \u2013 applying is always free and directly with the employer. TalentSponsor Global does not give immigration advice; it can introduce you to an authorised adviser. Opens talentsponsor.co.uk in a new tab."}
          </p>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "88px 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "18px" }}>
        {" "}
        <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", letterSpacing: "-0.01em" }}>
          {"Start your search today"}
        </h2>
        {" "}
        <p style={{ margin: "0", fontSize: "18px", color: "#3D3D3D", maxWidth: "560px" }}>
          {"Search jobs abroad for free and see the sponsorship label, source and closing date on every job."}
        </p>
        {" "}
        <Link href="/jobs" style={{ marginTop: "6px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 30px", borderRadius: "10px" }}>
          {"Search jobs"}
        </Link>
        {" "}
      </section>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
