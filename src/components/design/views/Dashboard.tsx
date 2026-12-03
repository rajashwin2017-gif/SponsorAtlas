/* eslint-disable */
// Generated from the design board Dashboard.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function DashboardView({ v = {} }: { v?: any }) {
  return (
    <>
    {" "}
    {" "}
    <div style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#141414", background: "#FAF8F6", fontSize: "16px", lineHeight: "1.5", minHeight: "100vh" }}>
      {" "}
      {" "}
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "32px 24px 72px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
        {" "}
        <nav aria-label="Account" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "4px", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "14px", padding: "12px" }}>
          {" "}
          <Link href="/dashboard" aria-current="page" style={{ textDecoration: "none", color: "#FFFFFF", background: "#141414", fontWeight: "700", padding: "12px 14px", borderRadius: "8px" }}>
            {"Overview"}
          </Link>
          {" "}
          <a href="#saved" style={{ textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" }}>
            {"Saved jobs"}
          </a>
          {" "}
          <a href="#apps" style={{ textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" }}>
            {"My applications"}
          </a>
          {" "}
          <a href="#alerts" style={{ textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" }}>
            {"Job alerts"}
          </a>
          {" "}
          <Link href="/checks/report" style={{ textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" }}>
            {"My checks"}
          </Link>
          {" "}
          <a href="#billing" style={{ textDecoration: "none", color: "#141414", fontWeight: "600", padding: "12px 14px", borderRadius: "8px" }}>
            {"Account and billing"}
          </a>
          {" "}
        </nav>
        {" "}
        <main style={{ flex: "999 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
            {" "}
            <div>
              <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "34px" }}>
                {"Welcome back"}
              </h1>
              <p style={{ margin: "4px 0 0", color: "#3D3D3D" }}>
                {"You have "}
                <strong>
                  {"5 new jobs"}
                </strong>
                {" matching your alerts since yesterday."}
              </p>
            </div>
            {" "}
            <Link href="/jobs" style={{ display: "inline-flex", alignItems: "center", gap: "12px", background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "7px 7px 7px 18px", borderRadius: "10px" }}>
              {"See new jobs "}
              <span style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {"\u2192"}
              </span>
            </Link>
            {" "}
          </div>
          {" "}
          <section id="apps" aria-labelledby="ah" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <h2 id="ah" style={{ margin: "0", fontSize: "20px" }}>
                {"My applications"}
              </h2>
              <span style={{ fontSize: "14px", color: "#5A5A5A" }}>
                {"Drag a job to update its stage"}
              </span>
            </div>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
              {" "}
              {(v.cols || []).map((col: any, col_i: number) => (
                <Fragment key={col_i}>
                  {" "}
                  <div style={{ background: "#FAF8F6", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px", minHeight: "160px" }}>
                    {" "}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "700" }}>
                      <span>
                        {col.name}
                      </span>
                      <span style={{ color: "#5A5A5A" }}>
                        {col.count}
                      </span>
                    </div>
                    {" "}
                    {(col.items || []).map((it: any, it_i: number) => (
                      <Fragment key={it_i}>
                        {" "}
                        <Link href="/jobs" style={{ textDecoration: "none", color: "#141414", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}>
                          <span style={{ fontWeight: "700", fontSize: "14px" }}>
                            {it.t}
                          </span>
                          <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                            {it.p}
                          </span>
                        </Link>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "space-between", background: "#FFF1D6", borderRadius: "10px", padding: "12px 16px" }}>
              {" "}
              <p style={{ margin: "0", fontSize: "15px", color: "#5C3B00" }}>
                {"You clicked Apply on "}
                <strong>
                  {"Care Team Leader"}
                </strong>
                {" 2 days ago. Did you submit an application?"}
              </p>
              {" "}
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" style={{ border: "0", background: "#141414", color: "#FFFFFF", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "700", cursor: "pointer" }}>
                  {"Yes, I applied"}
                </button>
                <button type="button" style={{ border: "1px solid #C9A869", background: "transparent", borderRadius: "8px", minHeight: "40px", padding: "0 14px", fontWeight: "600", cursor: "pointer" }}>
                  {"Not yet"}
                </button>
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            {" "}
            <section id="alerts" aria-labelledby="alh" style={{ flex: "1 1 340px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 id="alh" style={{ margin: "0", fontSize: "20px" }}>
                  {"Job alerts"}
                </h2>
                <Link href="/jobs" style={{ fontWeight: "600", fontSize: "14px" }}>
                  {"+ New alert"}
                </Link>
              </div>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px", display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
                <div>
                  <p style={{ margin: "0", fontWeight: "700" }}>
                    {"Care assistant \u00b7 Birmingham"}
                  </p>
                  <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                    {"Visa support stated \u00b7 Daily email"}
                  </p>
                </div>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Editing at launch"}
                </span>
              </div>
              {" "}
              <div style={{ border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px", display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
                <div>
                  <p style={{ margin: "0", fontWeight: "700" }}>
                    {"Senior carer \u00b7 West Midlands"}
                  </p>
                  <p style={{ margin: "0", fontSize: "13px", color: "#5A5A5A" }}>
                    {"Visa support stated \u00b7 Weekly email"}
                  </p>
                </div>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Editing at launch"}
                </span>
              </div>
              {" "}
            </section>
            {" "}
            <section aria-labelledby="ch" style={{ flex: "1 1 340px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 id="ch" style={{ margin: "0", fontSize: "20px" }}>
                  {"My checks"}
                </h2>
                <Link href="/checks" style={{ fontWeight: "600", fontSize: "14px" }}>
                  {"+ New check"}
                </Link>
              </div>
              {" "}
              <Link href="/checks/report" style={{ textDecoration: "none", color: "#141414", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {" "}
                <span style={{ fontWeight: "700" }}>
                  {"Senior Care Assistant \u00b7 Example Care Ltd"}
                </span>
                {" "}
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#7A4F00", background: "#FFF1D6", padding: "3px 8px", borderRadius: "5px" }}>
                    {"Further verification needed"}
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#3D3D3D", background: "#ECEAE7", padding: "3px 8px", borderRadius: "5px" }}>
                    {"Employer: permission needed"}
                  </span>
                </span>
                {" "}
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"Case TSF-[000000] \u00b7 Report v1 \u00b7 9 Nov 2026"}
                </span>
                {" "}
              </Link>
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          <section id="billing" aria-labelledby="bh" style={{ background: "#141414", color: "#FFFFFF", borderRadius: "16px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
            {" "}
            <div>
              <h2 id="bh" style={{ margin: "0", fontSize: "13px", letterSpacing: "0.08em", color: "#BDBDBD" }}>
                {"YOUR PLAN"}
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "700" }}>
                {"Pro \u00b7 "}{v.price}{" a month"}
              </p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", color: "#CFCFCF" }}>
                {"Billed in "}{v.curName}{" \u00b7 renews on 9 Dec 2026 at "}{v.price}{" \u00b7 cancel anytime"}
              </p>
            </div>
            {" "}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link href="/pricing" style={{ background: "#FFFFFF", color: "#141414", textDecoration: "none", fontWeight: "700", padding: "11px 16px", borderRadius: "8px" }}>
                {"Change plan"}
              </Link>
              <span style={{ color: "#D5D8DE", fontSize: "14px", padding: "11px 6px" }}>
                {"Billing history and Cancel plan open here at launch \u2013 you can cancel any time from your account."}
              </span>
            </div>
            {" "}
          </section>
          {" "}
        </main>
        {" "}
      </div>
      {" "}
      {" "}
    </div>
    {" "}
    </>
  );
}
