import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dc-root">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
