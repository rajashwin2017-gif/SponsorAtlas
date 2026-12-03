/* eslint-disable */
// Generated from the design board CheckReview.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CheckReviewView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E5E1" }}>
        {" "}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px" }}>
          {" "}
          <Link href="/" aria-label="The Sponsor Finder home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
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
          <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
            {"Case TSF-[000000]"}
          </span>
          {" "}
        </div>
        {" "}
      </header>
      {" "}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px 88px", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <ol aria-label="Progress" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 28px", fontSize: "14px", fontWeight: "600", color: "#5A5A5A" }}>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"\u2713"}
            </span>
            {"Choose a check"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#141414", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"\u2713"}
            </span>
            {"Details and upload"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center", color: "#141414" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#CD2C24", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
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
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "38px", lineHeight: "1.12" }}>
            {"Check what we found"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", color: "#3D3D3D", maxWidth: "700px" }}>
            {"We read these details from your documents. Correct anything we got wrong. Your changes are saved alongside the original, and treated as what you've told us rather than independent evidence."}
          </p>
          {" "}
        </div>
        {" "}
        <div role="status" style={{ display: "flex", gap: "12px", alignItems: "flex-start", background: "#FFF1D6", borderRadius: "12px", padding: "16px 18px" }}>
          {" "}
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7A4F00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "1px" }}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5v.5" />
          </svg>
          {" "}
          <p style={{ margin: "0", color: "#5C3B00", fontSize: "15px" }}>
            <strong>
              {"2 details need your attention."}
            </strong>
            {" We couldn't read them clearly, or they differ between your documents."}
          </p>
          {" "}
        </div>
        {" "}
        <div style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", overflowX: "auto", minWidth: "0", maxWidth: "100%", position: "relative" }}>
          {" "}
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "620px" }}>
            {" "}
            <thead>
              {" "}
              <tr style={{ textAlign: "left", background: "#F4F1ED" }}>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Detail"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"What we read"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px", fontSize: "13px", color: "#3D3D3D" }}>
                  {"Found in"}
                </th>
                {" "}
                <th scope="col" style={{ padding: "14px 20px" }}>
                  <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
                    {"Action"}
                  </span>
                </th>
                {" "}
              </tr>
              {" "}
            </thead>
            {" "}
            <tbody>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Employer"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  {"Example Care Ltd"}
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"job-advert.pdf \u00b7 page 1"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Job title"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  {"Senior Care Assistant"}
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"job-advert.pdf \u00b7 page 1"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Work location"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  {"Birmingham"}
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"job-advert.pdf \u00b7 page 1"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7", background: "#FFFAF0" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Salary"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  <span style={{ display: "block" }}>
                    {"\u00a326,500 a year"}
                  </span>
                  <span style={{ display: "block" }}>
                    {"\u00a323,000 a year"}
                  </span>
                  <span style={{ display: "inline-block", marginTop: "6px", fontSize: "13px", fontWeight: "700", color: "#7A4F00", background: "#FFF1D6", padding: "3px 8px", borderRadius: "5px" }}>
                    {"Different amounts"}
                  </span>
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  <span style={{ display: "block" }}>
                    {"job-advert.pdf \u00b7 page 2"}
                  </span>
                  <span style={{ display: "block" }}>
                    {"recruiter-message.png"}
                  </span>
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Hours"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  {"37.5 a week"}
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"job-advert.pdf \u00b7 page 2"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Sender email"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  {"examplecare.recruiter@gmail.com"}
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"recruiter-message.png"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "1px solid #C9C4BE", background: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Edit"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
              <tr style={{ borderTop: "1px solid #EEEBE7", background: "#FFFAF0" }}>
                {" "}
                <th scope="row" style={{ padding: "16px 20px", textAlign: "left", fontWeight: "600" }}>
                  {"Payment requested"}
                </th>
                {" "}
                <td style={{ padding: "16px 20px" }}>
                  <span style={{ display: "block" }}>
                    {"\u00a32,[?]00 \u2013 \"CoS fee\""}
                  </span>
                  <span style={{ display: "inline-block", marginTop: "6px", fontSize: "13px", fontWeight: "700", color: "#7A4F00", background: "#FFF1D6", padding: "3px 8px", borderRadius: "5px" }}>
                    {"Couldn't read clearly"}
                  </span>
                </td>
                {" "}
                <td style={{ padding: "16px 20px", color: "#5A5A5A" }}>
                  {"recruiter-message.png"}
                </td>
                {" "}
                <td style={{ padding: "8px 20px", textAlign: "right" }}>
                  <button type="button" style={{ border: "0", background: "#141414", color: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                    {"Correct"}
                  </button>
                </td>
                {" "}
              </tr>
              {" "}
            </tbody>
            {" "}
          </table>
          {" "}
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
          {"Anything we couldn't find is left blank. We never guess missing details."}
        </p>
        {" "}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          {" "}
          <Link href="/checks/details" style={{ color: "#141414", fontWeight: "600", padding: "14px 0" }}>
            {"\u2190 Add or change documents"}
          </Link>
          {" "}
          <Link href="/checks/report" style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "15px 28px", borderRadius: "10px" }}>
            {"Run the checks"}
          </Link>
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
