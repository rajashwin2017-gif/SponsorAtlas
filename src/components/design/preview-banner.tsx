// Same style as the design's own prototype banner. Used on the job-and-offer
// check pages until checks open, so example data is never mistaken for a real case.
export function PreviewBanner({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#141414", color: "#E8E8E8", fontSize: "13px", textAlign: "center", padding: "7px 16px", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      {children}
    </div>
  );
}
