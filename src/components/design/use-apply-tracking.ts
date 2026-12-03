"use client";

import { useSession } from "next-auth/react";

/** Adds an onApply handler to each job card that records the click on My account (signed-in users only). */
export function useApplyTracking() {
  const { status } = useSession();
  return (jobs: any[] = []) =>
    status !== "authenticated"
      ? jobs
      : jobs.map((j) => ({
          ...j,
          onApply: () => {
            const body = JSON.stringify({
              jobKey: j.url || `${j.title}|${j.emp}`,
              title: j.title,
              employer: j.emp ?? "",
              place: j.place ?? "",
              url: j.url,
              applyClicked: true,
            });
            try {
              fetch("/api/user/tracked-jobs", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
            } catch {}
          },
        }));
}
