"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { HeaderView } from "@/components/design/views/Header";
import { currencyVals, useCurrency } from "@/components/design/currency";

const COOKIE_KEY = "tsf-cookie-consent";

export function SiteHeader() {
  const pathname = usePathname();
  const { status } = useSession();
  const [open, setOpen] = useState(false);
  const [cookie, setCookie] = useState<string | null>("pending");
  const [cur, setCur] = useCurrency();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    try {
      setCookie(window.localStorage.getItem(COOKIE_KEY));
    } catch {
      setCookie(null);
    }
  }, []);

  const choose = (v: string) => {
    setCookie(v);
    try {
      window.localStorage.setItem(COOKIE_KEY, v);
    } catch {}
  };

  return (
    <HeaderView
      v={{
        desk: true,
        phone: true,
        open,
        openAttr: open ? "true" : "false",
        menuLabel: open ? "Close" : "Menu",
        toggle: () => setOpen((o) => !o),
        ...currencyVals(cur, setCur),
        showCookie: cookie === null,
        cookieAll: () => choose("all"),
        cookieNecessary: () => choose("necessary"),
        signedIn: status === "authenticated",
        signOut: () => signOut({ callbackUrl: "/" }),
      }}
    />
  );
}
