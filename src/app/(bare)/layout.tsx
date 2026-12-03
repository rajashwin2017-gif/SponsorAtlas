// Pages whose design boards have their own minimal header (check flow, sign-in).
export default function BareLayout({ children }: { children: React.ReactNode }) {
  return <div className="dc-root">{children}</div>;
}
