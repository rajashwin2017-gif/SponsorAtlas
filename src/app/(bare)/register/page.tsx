import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInPage } from "@/components/design/pages/sign-in";

export const metadata: Metadata = { title: "Create your free account" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SignInPage mode="reg" />
    </Suspense>
  );
}
