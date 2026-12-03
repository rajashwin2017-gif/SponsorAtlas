import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInPage } from "@/components/design/pages/sign-in";

export const metadata: Metadata = { title: "Sign in" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SignInPage mode="sign" />
    </Suspense>
  );
}
