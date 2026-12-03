/* eslint-disable */
// Generated from the design board JobsSearch.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function JobsSearchView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      {" "}
      <section style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <form aria-label="Search jobs" onSubmit={v.submitSearch} style={{ maxWidth: "1240px", margin: "0 auto", padding: "20px 24px", display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end", boxSizing: "border-box" }}>
          {" "}
          <div style={{ flex: "3 1 260px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="q" style={{ fontSize: "14px", fontWeight: "600" }}>
              {"What"}
            </label>
            <input id="q" name="q" type="text" defaultValue={v.qVal} placeholder="Job title, skill or company" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
          </div>
          {" "}
          <div style={{ flex: "2 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="c" style={{ fontSize: "14px", fontWeight: "600" }}>
              {"Country"}
            </label>
            <select id="c" name="country" key={v.ccName} defaultValue={v.ccName} style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", background: "#FFFFFF" }}>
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
          <div style={{ flex: "2 1 160px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="w" style={{ fontSize: "14px", fontWeight: "600" }}>
              {"City"}
            </label>
            <input id="w" name="city" type="text" defaultValue={v.cityVal} placeholder="Any city" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
          </div>
          {" "}
          <button type="submit" style={{ border: "0", fontSize: "16px", cursor: "pointer", flex: "0 1 150px", textAlign: "center", background: "#CD2C24", color: "#FFFFFF", fontWeight: "700", textDecoration: "none", padding: "13px 20px", borderRadius: "8px" }}>
            {"Search"}
          </button>
          {" "}
        </form>
        {" "}
      </section>
      {" "}
      <main style={{ maxWidth: "1240px", margin: "0 auto", padding: "28px 24px 72px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
        {" "}
        <aside aria-label="Filters" style={{ flex: "1 1 260px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", gap: "22px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ margin: "0", fontSize: "18px" }}>
              {"Filters"}
            </h2>
            <a href="#" onClick={v.clear} style={{ fontSize: "14px", fontWeight: "600" }}>
              {"Clear filters"}
            </a>
          </div>
          {" "}
          <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
            {" "}
            <legend style={{ fontWeight: "700", fontSize: "15px", padding: "0", marginBottom: "8px" }}>
              {"Your situation"}
            </legend>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {v.whoAll ? (
                <>
                  <button type="button" aria-pressed="true" onClick={v.pickAll} style={{ flex: "1 1 auto", border: "1.5px solid #141414", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"All"}
                  </button>
                </>
              ) : null}
              {v.whoAllOff ? (
                <>
                  <button type="button" aria-pressed="false" onClick={v.pickAll} style={{ flex: "1 1 auto", border: "1.5px solid #D6D2CD", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"All"}
                  </button>
                </>
              ) : null}
              {v.whoAbroad ? (
                <>
                  <button type="button" aria-pressed="true" onClick={v.pickAbroad} style={{ flex: "1 1 auto", border: "1.5px solid #141414", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"Applying from abroad"}
                  </button>
                </>
              ) : null}
              {v.whoAbroadOff ? (
                <>
                  <button type="button" aria-pressed="false" onClick={v.pickAbroad} style={{ flex: "1 1 auto", border: "1.5px solid #D6D2CD", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"Applying from abroad"}
                  </button>
                </>
              ) : null}
              {v.whoUK ? (
                <>
                  <button type="button" aria-pressed="true" onClick={v.pickUK} style={{ flex: "1 1 auto", border: "1.5px solid #141414", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"Already in the UK"}
                  </button>
                </>
              ) : null}
              {v.whoUKOff ? (
                <>
                  <button type="button" aria-pressed="false" onClick={v.pickUK} style={{ flex: "1 1 auto", border: "1.5px solid #D6D2CD", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "13px", padding: "9px 8px", borderRadius: "8px", cursor: "pointer", fontFamily: "inherit" }}>
                    {"Already in the UK"}
                  </button>
                </>
              ) : null}
            </div>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
              {"\u201cAlready in the UK\u201d is for Skilled Worker visa holders changing employer and Graduate (PSW) visa holders switching to Skilled Worker."}
            </p>
            {" "}
          </fieldset>
          {" "}
          <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <legend style={{ fontWeight: "700", fontSize: "15px", padding: "0", marginBottom: "8px" }}>
              {"Sector"}
            </legend>
            {" "}
            {(v.sectors || []).map((s: any, s_i: number) => (
              <Fragment key={s_i}>
                {" "}
                <button type="button" aria-pressed={s.on} onClick={s.pick} style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "34px", fontSize: "15px", border: "0", background: "transparent", padding: "0", textAlign: "left", cursor: "pointer", color: "#141414", fontFamily: "inherit" }}>
                  {s.on ? (
                    <>
                      <span aria-hidden="true" style={{ width: "18px", height: "18px", borderRadius: "50%", border: "5px solid #CD2C24", boxSizing: "border-box", flex: "none" }} />
                    </>
                  ) : null}
                  {s.off ? (
                    <>
                      <span aria-hidden="true" style={{ width: "18px", height: "18px", borderRadius: "50%", border: "1.5px solid #8A8580", boxSizing: "border-box", flex: "none" }} />
                    </>
                  ) : null}
                  {s.name}{" "}
                  <span style={{ marginLeft: "auto", color: "#5A5A5A", fontSize: "13px" }}>
                    {s.n}
                  </span>
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
          </fieldset>
          {" "}
          <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <legend style={{ fontWeight: "700", fontSize: "15px", padding: "0", marginBottom: "8px" }}>
              {"Country"}
            </legend>
            {" "}
            {(v.ctry || []).map((x: any, x_i: number) => (
              <Fragment key={x_i}>
                {" "}
                <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
                  <input type="checkbox" checked={x.on} readOnly style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
                  {x.name}{" "}
                  <span style={{ marginLeft: "auto", color: "#5A5A5A", fontSize: "13px" }}>
                    {x.n}
                  </span>
                </label>
                {" "}
              </Fragment>
            ))}
            {" "}
          </fieldset>
          {" "}
          <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <legend style={{ fontWeight: "700", fontSize: "15px", padding: "0", marginBottom: "8px" }}>
              {"Education needed"}
            </legend>
            {" "}
            <p style={{ margin: "-4px 0 4px", fontSize: "13px", color: "#5A5A5A" }}>
              {"\"No degree\" jobs may still need experience, a qualification or a language test."}
            </p>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"Degree"}
            </label>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"Trade or vocational qualification"}
            </label>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"No degree needed"}
            </label>
            {" "}
          </fieldset>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="route" style={{ fontWeight: "700", fontSize: "15px" }}>
              {"Visa route"}
            </label>
            <select id="route" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "10px 12px", minHeight: "44px", background: "#FFFFFF" }}>
              <option>
                {"Any route"}
              </option>
              <option>
                {"UK \u2013 Skilled Worker"}
              </option>
              <option>
                {"UK \u2013 Seasonal Worker"}
              </option>
              <option>
                {"Ireland \u2013 General Employment Permit"}
              </option>
              <option>
                {"Ireland \u2013 Critical Skills"}
              </option>
              <option>
                {"Canada \u2013 LMIA work permit"}
              </option>
              <option>
                {"Australia \u2013 Skills in Demand"}
              </option>
              <option>
                {"Germany \u2013 EU Blue Card"}
              </option>
              <option>
                {"EU \u2013 national work permit"}
              </option>
            </select>
          </div>
          {" "}
          <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <legend style={{ fontWeight: "700", fontSize: "15px", padding: "0", marginBottom: "8px" }}>
              {"Sponsorship label"}
            </legend>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"Visa support stated"}
            </label>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px", fontSize: "15px" }}>
              <input type="checkbox" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
              {"Restricted eligibility"}
            </label>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
              {"We only list jobs where the advert offers sponsorship or visa support. Jobs past their closing date are hidden automatically."}
            </p>
            {" "}
          </fieldset>
          {" "}
        </aside>
        {" "}
        <section aria-labelledby="rh" style={{ flex: "999 1 620px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            {" "}
            <h1 id="rh" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "26px" }}>
              {v.heading}
            </h1>
            {" "}
            <label style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "14px", fontWeight: "600" }}>
              {"Sort by "}
              <select style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "8px 10px", minHeight: "40px", background: "#FFFFFF" }}>
                <option>
                  {"Most recent"}
                </option>
                <option>
                  {"Salary (high to low)"}
                </option>
              </select>
            </label>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            {" "}
            {v.filtered ? (
              <>
                <button type="button" onClick={v.clear} aria-label={`Remove filter: ${v.filterLabel}`} style={{ display: "inline-flex", gap: "8px", alignItems: "center", border: "0", background: "#CD2C24", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", padding: "7px 14px", borderRadius: "999px", cursor: "pointer" }}>
                  {v.filterLabel}{" "}
                  <span aria-hidden="true">
                    {"\u00d7"}
                  </span>
                </button>
                <button type="button" onClick={v.clear} style={{ border: "0", background: "transparent", color: "#B3241D", fontWeight: "700", fontSize: "14px", textDecoration: "underline", cursor: "pointer" }}>
                  {"Show all jobs"}
                </button>
              </>
            ) : null}
            {" "}
            {v.unfiltered ? (
              <>
                <span style={{ display: "inline-flex", gap: "6px", alignItems: "center", background: "#141414", color: "#FFFFFF", fontSize: "14px", fontWeight: "600", padding: "6px 12px", borderRadius: "999px" }}>
                  {"All jobs \u00b7 all countries"}
                </span>
              </>
            ) : null}
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#1B4A2E", background: "#E6F2EA", borderRadius: "10px", padding: "12px 16px" }}>
            {(v.reviewedLine || "Live listings (date shown on each job).") + " Each one links to the employer's original website and is hidden automatically after its closing date. Read \"Who can apply\" and \"Not yet confirmed\" before applying."}
          </p>
          {" "}
          {v.empty ? (
            <>
              <div style={{ background: "#FFFFFF", border: "1px dashed #C9C4BE", borderRadius: "14px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start" }}>
                {" "}
                <h2 style={{ margin: "0", fontSize: "20px" }}>
                  {"No current jobs match these filters"}
                </h2>
                {" "}
                <p style={{ margin: "0", color: "#3D3D3D", maxWidth: "620px" }}>
                  {"Try another country or sector. Job alerts for new matches are coming soon."}
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "4px" }}>
                  <button type="button" onClick={v.clear} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", padding: "11px 18px", borderRadius: "8px", cursor: "pointer" }}>
                    {"Show all jobs"}
                  </button>
                  <Link href="/countries" style={{ border: "1.5px solid #D6D2CD", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "10px 18px", borderRadius: "8px" }}>
                    {"Browse country guides"}
                  </Link>
                </div>
                {" "}
              </div>
            </>
          ) : null}
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            {" "}
            {(v.jobs || []).map((j: any, j_i: number) => (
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
                  {j.rtw ? (
                    <>
                      <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "700", color: "#3D3D3D", background: "#EEEBE7", padding: "4px 9px", borderRadius: "6px" }}>
                        {"Existing right to work required"}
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
                  <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "112px minmax(0, 1fr)", gap: "6px 10px", fontSize: "14px" }}>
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
                      {"Overseas applicants"}
                    </dt>
                    <dd style={{ margin: "0" }}>
                      {j.overseas}
                    </dd>
                    {" "}
                    {j.hasInUK ? (
                      <>
                        <dt style={{ color: "#5A5A5A" }}>
                          {"Already in the UK"}
                        </dt>
                        <dd style={{ margin: "0" }}>
                          {j.inUK}
                        </dd>
                      </>
                    ) : null}
                    {" "}
                    <dt style={{ color: "#5A5A5A" }}>
                      {"Advert wording"}
                    </dt>
                    <dd style={{ margin: "0" }}>
                      {j.wording}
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
                      {"Published"}
                    </dt>
                    <dd style={{ margin: "0" }}>
                      {j.published}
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
                      {j.reviewed}{" (link, content and visa wording)"}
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
          <div style={{ background: "#141414", color: "#FFFFFF", borderRadius: "14px", padding: "22px 24px", display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center", justifyContent: "space-between" }}>
            {" "}
            <div>
              <p style={{ margin: "0", fontWeight: "700", fontSize: "17px" }}>
                {"Job alerts are coming soon"}
              </p>
              <p style={{ margin: "2px 0 0", color: "#CFCFCF", fontSize: "15px" }}>
                {"Email alerts for new matching jobs open at launch, with consent and one-click unsubscribe."}
              </p>
            </div>
            {" "}
            <Link href="/countries" style={{ background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "12px 20px", borderRadius: "8px" }}>
              {"Browse country guides"}
            </Link>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
            {"Jobs come from official job boards, permitted feeds and employer submissions, with duplicates removed and summaries written by us. Each one links to the original advert, and you always apply on the employer's own site, for free."}
          </p>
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
