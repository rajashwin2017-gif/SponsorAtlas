import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackToModules() {
  return (
    <Link
      href="/admin"
      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-3.5" /> All modules
    </Link>
  );
}
