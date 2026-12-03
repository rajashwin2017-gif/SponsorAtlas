import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EmployerProfileView } from "@/components/design/views/EmployerProfile";
import { getSponsorById, getSponsors } from "@/lib/sponsor-store";
import { SOC_CODES } from "@/lib/soc-data";
import { lookupCareers } from "@/lib/careers-data";
import { getLiveJobs } from "@/lib/job-feed";
import { getSession } from "@/lib/session";
import { formatGBP, shortRoutes } from "@/lib/utils";

// Date of the register snapshot the sponsor data was built from.
const REGISTER_DATE = "22 Jun 2025";

export function generateStaticParams() {
  return getSponsors()
    .slice(0, 200)
    .map((s) => ({ id: s.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const s = getSponsorById(params.id);
  if (!s) return { title: "Employer not found" };
  const cosText = s.cos2025Total ? ` Assigned ${s.cos2025Total.toLocaleString("en-GB")} Certificates of Sponsorship in 2025.` : "";
  return {
    title: `${s.organisationName} – Employer profile`,
    description: `${s.organisationName}, ${s.town}: ${s.rating}-rated UK sponsor licence for ${s.route}.${cosText}`,
  };
}

async function jobsFor(sponsorId: string) {
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), 2500));
  const jobs = await Promise.race([getLiveJobs().catch(() => null), timeout]);
  return (jobs ?? []).filter((j) => j.sponsorId === sponsorId).slice(0, 20);
}

export default async function SponsorPage({ params }: { params: { id: string } }) {
  const s = getSponsorById(params.id);
  if (!s) notFound();

  const session = await getSession();
  const tier = session?.user?.subscriptionTier;
  const isPro = tier === "pro" || tier === "pro_plus";

  const routes = (s.routes?.length ? s.routes : [s.route]).filter(Boolean);
  const cos = s.cos2025Total
    ? s.cos2025Total.toLocaleString("en-GB")
    : s.cos2025SwSuppressed || s.cos2025GbmSuppressed
    ? "Fewer than 5"
    : "None recorded";
  const jobs = await jobsFor(s.id);
  const careers = lookupCareers(s.organisationName);
  const careersUrl =
    careers?.url ??
    (careers?.type === "greenhouse" && careers.token
      ? `https://boards.greenhouse.io/${careers.token}`
      : careers?.type === "lever" && careers.token
      ? `https://jobs.lever.co/${careers.token}`
      : careers?.type === "workable" && careers.token
      ? `https://apply.workable.com/${careers.token}`
      : undefined);

  const roles = (s.suggestedSocCodes ?? [])
    .map((c) => SOC_CODES.find((x) => x.socCode === c))
    .filter(Boolean)
    .map((x) => ({
      code: x!.socCode,
      title: x!.occupationTitle,
      rate: x!.nationalPayScale ? "national pay scale" : formatGBP(x!.goingRate2026),
      href: `/soc-codes?q=${x!.socCode}`,
    }));

  const fmtCos = (n: number | null, suppressed: boolean) =>
    n ? n.toLocaleString("en-GB") : suppressed ? "< 5" : "0";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: s.organisationName,
    address: { "@type": "PostalAddress", addressLocality: s.town, addressRegion: s.county, addressCountry: "GB" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <EmployerProfileView
        v={{
          name: s.organisationName,
          subtitle: [s.town, s.county].filter(Boolean).join(", ") + ` · ${s.industryCategory}`,
          website: careersUrl,
          rating: `${s.rating}-rated`,
          routes: shortRoutes(routes) || "–",
          routesFull: routes.join(", ") || "–",
          registerDate: REGISTER_DATE,
          jobsHref: jobs.length ? "#open-jobs" : careersUrl ?? `/jobs?q=${encodeURIComponent(s.organisationName)}`,
          jobsLabel: jobs.length ? `View ${jobs.length} open ${jobs.length === 1 ? "job" : "jobs"} ` : "View open jobs ",
          cos,
          cosNote: "Historical – not current vacancies",
          activity: s.hiringActivity ?? "–",
          tier: s.sponsorTier ?? "–",
          isPro,
          strength: isPro ? `${s.sponsorStrengthScore}/100` : "Pro",
          strengthPct: isPro ? `${s.sponsorStrengthScore}%` : "0%",
          opportunity: isPro ? `${s.opportunityScore}/100` : "Pro",
          opportunityPct: isPro ? `${s.opportunityScore}%` : "0%",
          history: [
            { label: "Skilled Worker CoS, 2025", value: fmtCos(s.cos2025Sw, s.cos2025SwSuppressed), note: "Home Office, Jan–Dec 2025" },
            { label: "Global Business Mobility CoS, 2025", value: fmtCos(s.cos2025Gbm, s.cos2025GbmSuppressed), note: "Home Office, Jan–Dec 2025" },
          ],
          roles,
          townCounty: [s.town, s.county].filter(Boolean).join(" / ") || "–",
          typeRating: `${s.ratingType || "Worker"} · ${s.rating}-rated · ${s.licenceStatus}`,
          openJobs: jobs.map((j) => ({
            id: j.id,
            title: j.title,
            meta: [j.location, j.department, j.postedDaysAgo !== undefined ? `posted ${j.postedDaysAgo} days ago` : null]
              .filter(Boolean)
              .join(" · "),
            url: j.applyUrl,
          })),
        }}
      />
    </>
  );
}
