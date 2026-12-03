/* eslint-disable */
// Generated from the design board Header.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function HeaderView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", width: "100%" }}>
      {" "}
      {" "}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <div className="dc-hdr-desk">

            {" "}
            <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
              {" "}
              <Link href="/" aria-label="The Sponsor Finder home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", flex: "none" }}>
                {" "}
                <img src="/d/acb2230b407f681ac9dfe1baef4b9650.png" alt="" style={{ width: "44px", height: "41px", display: "block" }} />
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {" "}
                  <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "19px", color: "#141414", lineHeight: "1" }}>
                    {"THE "}
                    <span style={{ color: "#CD2C24" }}>
                      {"SPONSOR"}
                    </span>
                    {" FINDER"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "#5A5A5A", lineHeight: "1.2" }}>
                    {"by TalentSponsor Global"}
                  </span>
                  {" "}
                </span>
                {" "}
              </Link>
              {" "}
              <nav aria-label="Main" style={{ display: "flex", flexWrap: "nowrap", whiteSpace: "nowrap", justifyContent: "center", gap: "20px", fontSize: "15px", fontWeight: "600" }}>
                {" "}
                <Link href="/jobs" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"Find jobs"}
                </Link>
                {" "}
                <Link href="/countries" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"Countries"}
                </Link>
                {" "}
                <Link href="/search" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"UK employers"}
                </Link>
                {" "}
                <Link href="/checks" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"UK job and offer checks"}
                </Link>
                {" "}
                <Link href="/pricing" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"Pricing"}
                </Link>
                {" "}
                <Link href="/help" style={{ color: "#141414", textDecoration: "none", padding: "10px 0" }}>
                  {"Help"}
                </Link>
                {" "}
              </nav>
              {" "}
              <div style={{ display: "flex", gap: "8px", alignItems: "center", flex: "none" }}>
                {" "}
                <div role="group" aria-label="Currency" style={{ display: "flex", alignItems: "center", gap: "2px", border: "1px solid #DDD8D2", borderRadius: "999px", padding: "3px" }}>
                  {v.usd ? (
                    <>
                      <button type="button" aria-pressed="true" onClick={v.pickUSD} aria-label="US dollars" title="US dollars (USD)" style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"US$"}
                      </button>
                      <button type="button" aria-pressed="false" onClick={v.pickGBP} aria-label="Pounds sterling" title="Pounds sterling (GBP)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u00a3"}
                      </button>
                      <button type="button" aria-pressed="false" onClick={v.pickINR} aria-label="Indian rupees" title="Indian rupees (INR)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u20b9"}
                      </button>
                    </>
                  ) : null}
                  {v.gbp ? (
                    <>
                      <button type="button" aria-pressed="false" onClick={v.pickUSD} aria-label="US dollars" title="US dollars (USD)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"US$"}
                      </button>
                      <button type="button" aria-pressed="true" onClick={v.pickGBP} aria-label="Pounds sterling" title="Pounds sterling (GBP)" style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u00a3"}
                      </button>
                      <button type="button" aria-pressed="false" onClick={v.pickINR} aria-label="Indian rupees" title="Indian rupees (INR)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u20b9"}
                      </button>
                    </>
                  ) : null}
                  {v.inr ? (
                    <>
                      <button type="button" aria-pressed="false" onClick={v.pickUSD} aria-label="US dollars" title="US dollars (USD)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"US$"}
                      </button>
                      <button type="button" aria-pressed="false" onClick={v.pickGBP} aria-label="Pounds sterling" title="Pounds sterling (GBP)" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u00a3"}
                      </button>
                      <button type="button" aria-pressed="true" onClick={v.pickINR} aria-label="Indian rupees" title="Indian rupees (INR)" style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 9px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                        {"\u20b9"}
                      </button>
                    </>
                  ) : null}
                </div>
                {" "}
                <Link href="/countries" aria-label="Choose country: all countries" style={{ display: "flex", alignItems: "center", gap: "6px", color: "#141414", fontWeight: "600", fontSize: "14px", textDecoration: "none", padding: "9px 12px", border: "1px solid #DDD8D2", borderRadius: "999px" }}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
                  </svg>
                  {"All countries"}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </Link>
                {" "}
                <Link href="/dashboard" style={{ color: "#141414", fontWeight: "600", textDecoration: "none", padding: "12px 6px" }}>
                  {"My account"}
                </Link>
                {" "}
                {v.signedIn ? (
                  <button type="button" onClick={v.signOut} style={{ border: "1.5px solid #141414", background: "transparent", color: "#141414", fontWeight: "600", fontSize: "16px", textDecoration: "none", padding: "10px 16px", borderRadius: "8px", cursor: "pointer" }}>
                    {"Sign out"}
                  </button>
                ) : (
                  <Link href="/login" style={{ border: "1.5px solid #141414", color: "#141414", fontWeight: "600", textDecoration: "none", padding: "10px 16px", borderRadius: "8px" }}>
                    {"Sign in"}
                  </Link>
                )}
                {" "}
              </div>
              {" "}
            </div>
            {" "}

        </div>
        {" "}
        <div className="dc-hdr-phone">

            {" "}
            <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              {" "}
              <Link href="/" aria-label="The Sponsor Finder home" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
                {" "}
                <img src="/d/acb2230b407f681ac9dfe1baef4b9650.png" alt="" style={{ width: "36px", height: "34px", display: "block" }} />
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {" "}
                  <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "16px", color: "#141414", lineHeight: "1" }}>
                    {"THE "}
                    <span style={{ color: "#CD2C24" }}>
                      {"SPONSOR"}
                    </span>
                    {" FINDER"}
                  </span>
                  {" "}
                  <span style={{ fontSize: "11px", fontWeight: "500", color: "#5A5A5A", lineHeight: "1.2" }}>
                    {"by TalentSponsor Global"}
                  </span>
                  {" "}
                </span>
                {" "}
              </Link>
              {" "}
              <button type="button" aria-expanded={v.openAttr} aria-controls="mnav" onClick={v.toggle} style={{ border: "1.5px solid #141414", background: "#FFFFFF", borderRadius: "10px", minWidth: "48px", minHeight: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "0 12px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>
                {" "}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                {v.menuLabel}{" "}
              </button>
              {" "}
            </div>
            {" "}
            {v.open ? (
              <>
                {" "}
                <nav id="mnav" aria-label="Main" style={{ borderTop: "1px solid #E8E5E1", padding: "8px 16px 20px", display: "flex", flexDirection: "column" }}>
                  {" "}
                  <Link href="/jobs" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Find jobs"}
                  </Link>
                  {" "}
                  <Link href="/countries" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Countries"}
                  </Link>
                  {" "}
                  <Link href="/quiz" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Find countries to explore"}
                  </Link>
                  {" "}
                  <Link href="/jobs-without-a-degree" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Jobs without a degree"}
                  </Link>
                  {" "}
                  <Link href="/search" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"UK employer research"}
                  </Link>
                  {" "}
                  <Link href="/checks" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"UK job and offer checks"}
                  </Link>
                  {" "}
                  <Link href="/soc-codes" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"UK SOC codes"}
                  </Link>
                  {" "}
                  <Link href="/pricing" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Pricing"}
                  </Link>
                  {" "}
                  <Link href="/blog" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Blog"}
                  </Link>
                  {" "}
                  <Link href="/help" style={{ color: "#141414", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    {"Help"}
                  </Link>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 4px", borderBottom: "1px solid #F1EEEA" }}>
                    <span style={{ fontWeight: "700", fontSize: "16px" }}>
                      {"Currency"}
                    </span>
                    <div role="group" aria-label="Currency" style={{ display: "flex", alignItems: "center", gap: "2px", border: "1px solid #DDD8D2", borderRadius: "999px", padding: "3px" }}>
                      {v.usd ? (
                        <>
                          <button type="button" aria-pressed="true" onClick={v.pickUSD} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"US$"}
                          </button>
                          <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u00a3 GBP"}
                          </button>
                          <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u20b9 INR"}
                          </button>
                        </>
                      ) : null}
                      {v.gbp ? (
                        <>
                          <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"US$"}
                          </button>
                          <button type="button" aria-pressed="true" onClick={v.pickGBP} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u00a3 GBP"}
                          </button>
                          <button type="button" aria-pressed="false" onClick={v.pickINR} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u20b9 INR"}
                          </button>
                        </>
                      ) : null}
                      {v.inr ? (
                        <>
                          <button type="button" aria-pressed="false" onClick={v.pickUSD} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"US$"}
                          </button>
                          <button type="button" aria-pressed="false" onClick={v.pickGBP} style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u00a3 GBP"}
                          </button>
                          <button type="button" aria-pressed="true" onClick={v.pickINR} style={{ border: "0", background: "#141414", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", padding: "0 10px", borderRadius: "999px", minHeight: "30px", cursor: "pointer" }}>
                            {"\u20b9 INR"}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>
                  {" "}
                  <div style={{ display: "flex", gap: "10px", paddingTop: "16px" }}>
                    {" "}
                    {v.signedIn ? (
                      <>
                        <Link href="/dashboard" style={{ flex: "1", textAlign: "center", border: "1.5px solid #141414", color: "#141414", fontWeight: "700", textDecoration: "none", padding: "13px", borderRadius: "10px" }}>
                          {"My account"}
                        </Link>
                        {" "}
                        <button type="button" onClick={v.signOut} style={{ flex: "1", textAlign: "center", border: "0", background: "#CD2C24", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", padding: "13px", borderRadius: "10px", cursor: "pointer" }}>
                          {"Sign out"}
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href="/login" style={{ flex: "1", textAlign: "center", border: "1.5px solid #141414", color: "#141414", fontWeight: "700", textDecoration: "none", padding: "13px", borderRadius: "10px" }}>
                          {"Sign in"}
                        </Link>
                        {" "}
                        <Link href="/register" style={{ flex: "1", textAlign: "center", background: "#CD2C24", color: "#FFFFFF", fontWeight: "700", textDecoration: "none", padding: "13px", borderRadius: "10px" }}>
                          {"Register free"}
                        </Link>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                </nav>
                {" "}
              </>
            ) : null}
            {" "}

        </div>
        {" "}
      </header>
      {" "}
      {v.showCookie ? (
        <>
          {" "}
          <div role="region" aria-label="Cookie choices" style={{ position: "fixed", left: "16px", right: "16px", bottom: "16px", zIndex: "50", maxWidth: "760px", margin: "0 auto", background: "#141414", color: "#FFFFFF", borderRadius: "14px", boxShadow: "0 12px 40px rgba(0,0,0,0.28)", padding: "18px 20px", display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
            {" "}
            <p style={{ margin: "0", flex: "1 1 320px", fontSize: "14px", lineHeight: "1.55", color: "#E4E4E4" }}>
              <strong style={{ color: "#FFFFFF" }}>
                {"Your cookie choices."}
              </strong>
              {" We use necessary cookies to run the site. Can we also use analytics cookies to improve it? "}
              <Link href="/cookies" style={{ color: "#FF8A82" }}>
                {"Cookie policy"}
              </Link>
            </p>
            {" "}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {" "}
              <button type="button" onClick={v.cookieNecessary} style={{ border: "1.5px solid #FFFFFF", background: "transparent", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", padding: "0 16px", minHeight: "44px", borderRadius: "10px", cursor: "pointer" }}>
                {"Necessary only"}
              </button>
              {" "}
              <button type="button" onClick={v.cookieAll} style={{ border: "0", background: "#FFFFFF", color: "#141414", fontWeight: "700", fontSize: "14px", padding: "0 16px", minHeight: "44px", borderRadius: "10px", cursor: "pointer" }}>
                {"Accept analytics"}
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </>
      ) : null}
      {" "}
    </div>
    {" "}
    </>
  );
}
