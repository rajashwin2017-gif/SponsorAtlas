/* eslint-disable */
// Generated from the design board CheckDetails.dc.html — edit with care.
import { Fragment } from "react";
import Link from "next/link";

export function CheckDetailsView({ v = {} }: { v?: any }) {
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
          <Link href="/checks" style={{ color: "#141414", fontWeight: "600", textDecoration: "none", padding: "12px 0" }}>
            {"Cancel check"}
          </Link>
          {" "}
        </div>
        {" "}
      </header>
      {" "}
      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "48px 24px 88px", display: "flex", flexDirection: "column", gap: "32px" }}>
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
          <li style={{ display: "flex", gap: "8px", alignItems: "center", color: "#141414" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#CD2C24", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
              {"2"}
            </span>
            {"Details and upload"}
          </li>
          {" "}
          <li style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: "1.5px solid #BDB8B2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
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
          <p style={{ margin: "0", fontSize: "14px", fontWeight: "700", color: "#CD2C24" }}>
            {"JOB ADVERT CHECK"}
          </p>
          {" "}
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "38px", lineHeight: "1.12" }}>
            {"Tell us about the job"}
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", color: "#3D3D3D" }}>
            {"We need the employer's name and at least one link, document or message."}
          </p>
          {" "}
        </div>
        {" "}
        {" "}
        <section aria-labelledby="s1" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {" "}
          <h2 id="s1" style={{ margin: "0", fontSize: "19px" }}>
            {"Employer and job"}
          </h2>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <label htmlFor="emp" style={{ fontWeight: "600" }}>
              {"Employer name "}
              <span style={{ color: "#CD2C24" }}>
                {"(required)"}
              </span>
            </label>
            {" "}
            <input id="emp" type="text" placeholder="As it appears on the advert or letter" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {" "}
            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <label htmlFor="town" style={{ fontWeight: "600" }}>
                {"Town or city "}
                <span style={{ fontWeight: "400", color: "#5A5A5A" }}>
                  {"(if known)"}
                </span>
              </label>
              {" "}
              <input id="town" type="text" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
              {" "}
            </div>
            {" "}
            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {" "}
              <label htmlFor="route" style={{ fontWeight: "600" }}>
                {"Visa route "}
                <span style={{ fontWeight: "400", color: "#5A5A5A" }}>
                  {"(if known)"}
                </span>
              </label>
              {" "}
              <select id="route" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", background: "#FFFFFF" }}>
                {" "}
                <option>
                  {"Not sure"}
                </option>
                <option>
                  {"Skilled Worker"}
                </option>
                <option>
                  {"Health and Care Worker"}
                </option>
                <option>
                  {"Global Business Mobility"}
                </option>
                <option>
                  {"Other"}
                </option>
                {" "}
              </select>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {" "}
            <label htmlFor="link" style={{ fontWeight: "600" }}>
              {"Link to the job advert"}
            </label>
            {" "}
            <input id="link" type="url" placeholder="https://" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", fontSize: "16px", minHeight: "48px", boxSizing: "border-box" }} />
            {" "}
          </div>
          {" "}
          <details style={{ borderTop: "1px solid #EEEBE7", paddingTop: "16px" }}>
            {" "}
            <summary style={{ fontWeight: "600" }}>
              {"Add recruiter, sender email or salary details (optional)"}
            </summary>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "16px" }}>
              {" "}
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="rec" style={{ fontWeight: "600" }}>
                  {"Recruiter or agency"}
                </label>
                <input id="rec" type="text" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="snd" style={{ fontWeight: "600" }}>
                  {"Sender email"}
                </label>
                <input id="snd" type="email" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="sal" style={{ fontWeight: "600" }}>
                  {"Salary offered"}
                </label>
                <input id="sal" type="text" placeholder="e.g. \u00a326,000 a year" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
              </div>
              {" "}
            </div>
            {" "}
          </details>
          {" "}
        </section>
        {" "}
        {" "}
        <section aria-labelledby="s2" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <h2 id="s2" style={{ margin: "0", fontSize: "19px" }}>
            {"Documents and messages"}
          </h2>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <div role="note" style={{ borderLeft: "4px solid #CD2C24", background: "#FFFFFF", borderRadius: "10px", padding: "16px 18px", fontSize: "15px", color: "#141414", boxShadow: "0 1px 0 #E8E5E1" }}>
              <strong style={{ display: "block", marginBottom: "4px" }}>
                {"What these checks can and can\u2019t do"}
              </strong>
              {"We check available information and look for inconsistencies or warning signs. We cannot authenticate a Certificate of Sponsorship through a public Home Office database or guarantee that an offer, employer or visa application is genuine or valid."}
            </div>
            {" "}
            <details open style={{ background: "#F4F1ED", borderRadius: "10px", padding: "14px 16px", fontSize: "14px", color: "#3D3D3D" }}>
              <summary style={{ fontWeight: "700", color: "#141414", cursor: "pointer" }}>
                {"Before you upload: how we handle your documents"}
              </summary>
              {" "}
              <ul style={{ margin: "10px 0 0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {" "}
                <li>
                  <strong>
                    {"Why we ask:"}
                  </strong>
                  {" to compare names, dates, pay and job details with official and public sources. Upload only what the check needs."}
                </li>
                {" "}
                <li>
                  <strong>
                    {"Who can see them:"}
                  </strong>
                  {" you and a small number of trained reviewers. Never other users or employers."}
                </li>
                {" "}
                <li>
                  <strong>
                    {"Redact first:"}
                  </strong>
                  {" cover passport, national ID, bank and card numbers. We never need a passport or bank details."}
                </li>
                {" "}
                <li>
                  <strong>
                    {"Storage:"}
                  </strong>
                  {" private, encrypted storage \u2013 never public folders, never in analytics or tracking tools."}
                </li>
                {" "}
                <li>
                  <strong>
                    {"Retention:"}
                  </strong>
                  {" deleted [30] days after your case closes (period to be confirmed before launch). Delete them sooner any time with \u201cDelete case\u201d."}
                </li>
                {" "}
                <li>
                  <strong>
                    {"Automated reading:"}
                  </strong>
                  {" a third-party AI service may extract text to speed up review. It is not allowed to keep your files or use them for training (provider to be named in the privacy policy)."}
                </li>
                {" "}
              </ul>
              {" "}
              <p style={{ margin: "10px 0 0" }}>
                <Link href="/privacy">
                  {"Read the privacy policy"}
                </Link>
              </p>
              {" "}
            </details>
            {" "}
          </div>
          {" "}
          <div style={{ border: "2px dashed #C9C4BE", borderRadius: "12px", padding: "32px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center", background: "#FAF8F6" }}>
            {" "}
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5A5A5A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            {" "}
            <p style={{ margin: "0", fontWeight: "600" }}>
              {"Drag files here or "}
              <label htmlFor="files" style={{ color: "#B3241D", textDecoration: "underline", cursor: "pointer" }}>
                {"choose files"}
              </label>
            </p>
            {" "}
            <input id="files" type="file" multiple style={{ position: "absolute", width: "1px", height: "1px", opacity: "0" }} />
            {" "}
            <p style={{ margin: "0", fontSize: "14px", color: "#5A5A5A" }}>
              {"PDF, JPG or PNG \u00b7 up to 5 files \u00b7 10 MB each \u00b7 30 pages in total"}
            </p>
            {" "}
          </div>
          {" "}
          <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            {" "}
            <li style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "12px 14px" }}>
              {" "}
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
                <path d="M14 3v5h5" />
              </svg>
              {" "}
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "600" }}>
                  {"job-advert.pdf"}
                </span>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"2 pages \u00b7 410 KB \u00b7 Ready"}
                </span>
              </span>
              {" "}
              <button type="button" aria-label="Remove job-advert.pdf" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "600", minHeight: "44px", padding: "0 8px", cursor: "pointer" }}>
                {"Remove"}
              </button>
              {" "}
            </li>
            {" "}
            <li style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E8E5E1", borderRadius: "10px", padding: "12px 14px" }}>
              {" "}
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#CD2C24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="9" cy="10" r="2" />
                <path d="M21 16l-5-5-8 9" />
              </svg>
              {" "}
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "600" }}>
                  {"recruiter-message.png"}
                </span>
                <span style={{ fontSize: "13px", color: "#5A5A5A" }}>
                  {"1 page \u00b7 1.2 MB \u00b7 Ready"}
                </span>
              </span>
              {" "}
              <button type="button" aria-label="Remove recruiter-message.png" style={{ border: "0", background: "transparent", color: "#3D3D3D", fontWeight: "600", minHeight: "44px", padding: "0 8px", cursor: "pointer" }}>
                {"Remove"}
              </button>
              {" "}
            </li>
            {" "}
          </ul>
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D", background: "#F4F1ED", borderRadius: "8px", padding: "12px 14px" }}>
            {"Tip: crop out unrelated conversations and cover any ID numbers we don't need. You don't need to upload a passport."}
          </p>
          {" "}
        </section>
        {" "}
        {" "}
        <section aria-labelledby="s3" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <h2 id="s3" style={{ margin: "0", fontSize: "19px" }}>
            {"Have you been asked to pay anything?"}
          </h2>
          {" "}
          <div role="radiogroup" aria-label="Payment requested" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {" "}
            <button type="button" role="radio" aria-checked={v.askedYes} onClick={v.pickYes} style={{ flex: "1 1 140px", minHeight: "48px", borderRadius: "8px", border: "1.5px solid #141414", background: "#FFFFFF", fontWeight: "600", cursor: "pointer" }}>
              {v.yesLabel}
            </button>
            {" "}
            <button type="button" role="radio" aria-checked={v.askedNo} onClick={v.pickNo} style={{ flex: "1 1 140px", minHeight: "48px", borderRadius: "8px", border: "1.5px solid #C9C4BE", background: "#FFFFFF", fontWeight: "600", cursor: "pointer" }}>
              {v.noLabel}
            </button>
            {" "}
          </div>
          {" "}
          {v.asked ? (
            <>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {" "}
                  <div style={{ flex: "2 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="amt" style={{ fontWeight: "600" }}>
                      {"Amount"}
                    </label>
                    <input id="amt" type="text" inputMode="decimal" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
                  </div>
                  {" "}
                  <div style={{ flex: "1 1 120px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="cur" style={{ fontWeight: "600" }}>
                      {"Currency"}
                    </label>
                    <select id="cur" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", background: "#FFFFFF" }}>
                      <option>
                        {"GBP \u00a3"}
                      </option>
                      <option>
                        {"INR \u20b9"}
                      </option>
                      <option>
                        {"NGN \u20a6"}
                      </option>
                      <option>
                        {"Other"}
                      </option>
                    </select>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="why" style={{ fontWeight: "600" }}>
                    {"What did they say it's for?"}
                  </label>
                  <input id="why" type="text" placeholder="e.g. CoS fee, visa processing, training, deposit" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
                </div>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {" "}
                  <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="rcp" style={{ fontWeight: "600" }}>
                      {"Who should receive it?"}
                    </label>
                    <input id="rcp" type="text" placeholder="Business or person name" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", boxSizing: "border-box" }} />
                  </div>
                  {" "}
                  <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="mth" style={{ fontWeight: "600" }}>
                      {"Payment method"}
                    </label>
                    <select id="mth" style={{ border: "1px solid #C9C4BE", borderRadius: "8px", padding: "12px 14px", minHeight: "48px", background: "#FFFFFF" }}>
                      <option>
                        {"Bank transfer"}
                      </option>
                      <option>
                        {"Card"}
                      </option>
                      <option>
                        {"Money transfer service"}
                      </option>
                      <option>
                        {"Cryptocurrency"}
                      </option>
                      <option>
                        {"Other"}
                      </option>
                    </select>
                  </div>
                  {" "}
                </div>
                {" "}
                <fieldset style={{ border: "0", padding: "0", margin: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  <legend style={{ fontWeight: "600", padding: "0", marginBottom: "8px" }}>
                    {"Have you already paid?"}
                  </legend>
                  {" "}
                  <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px" }}>
                    <input type="radio" name="paid" style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
                    {"No, not yet"}
                  </label>
                  {" "}
                  <label style={{ display: "flex", gap: "10px", alignItems: "center", minHeight: "32px" }}>
                    <input type="radio" name="paid" style={{ width: "20px", height: "20px", accentColor: "#CD2C24" }} />
                    {"Yes, I've paid some or all of it"}
                  </label>
                  {" "}
                </fieldset>
                {" "}
                <p style={{ margin: "0", fontSize: "14px", color: "#3D3D3D" }}>
                  {"We'll never ask for your bank login, card number or bank statements."}
                </p>
                {" "}
              </div>
              {" "}
            </>
          ) : null}
          {" "}
        </section>
        {" "}
        {" "}
        <section aria-labelledby="s4" style={{ background: "#FFFFFF", border: "1px solid #E8E5E1", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <h2 id="s4" style={{ margin: "0", fontSize: "19px" }}>
            {"Privacy and permissions"}
          </h2>
          {" "}
          <p style={{ margin: "0", fontSize: "15px", color: "#3D3D3D" }}>
            {"We'll read your documents to pull out key details and compare them with official sources. Your files are stored privately, seen only by you and our reviewers, and deleted [30] days after your case closes. "}
            <Link href="/privacy">
              {"How we handle your documents"}
            </Link>
          </p>
          {" "}
          <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", border: "1px solid #E0DCD7", borderRadius: "10px", padding: "16px" }}>
            {" "}
            <input type="checkbox" style={{ width: "22px", height: "22px", flex: "none", marginTop: "2px", accentColor: "#CD2C24" }} />
            {" "}
            <span>
              <span style={{ display: "block", fontWeight: "600" }}>
                {"You can contact the employer to confirm these details (optional)"}
              </span>
              <span style={{ display: "block", fontSize: "14px", color: "#3D3D3D", marginTop: "4px" }}>
                {"We'll find the employer independently and share only what's needed to confirm. If you say no, you'll still get your screening report, with employer confirmation marked as not requested."}
              </span>
            </span>
            {" "}
          </label>
          {" "}
        </section>
        {" "}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          {" "}
          <Link href="/checks" style={{ color: "#141414", fontWeight: "600", padding: "14px 0" }}>
            {"\u2190 Back"}
          </Link>
          {" "}
          <Link href="/checks/review" style={{ background: "#CD2C24", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "15px 28px", borderRadius: "10px" }}>
            {"Continue"}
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
