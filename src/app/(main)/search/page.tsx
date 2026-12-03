import type { Metadata } from "next";
import { EmployersView } from "@/components/design/views/Employers";
import { getIndustryList, getSponsors } from "@/lib/sponsor-store";
import { openJobCounts } from "@/lib/jobs/open-counts";
import { shortRoutes } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Find employers with a sponsor licence",
  description:
    "UK employer research: search 126,000+ organisations on the Home Office Register of Licensed Sponsors, with 2025 Certificate of Sponsorship data.",
};

const PAGE = 50;

export default async function Page({ searchParams }: { searchParams: { n?: string; t?: string; s?: string } }) {
  const n = (searchParams.n ?? "").trim();
  const t = (searchParams.t ?? "").trim();
  const s = searchParams.s && searchParams.s !== "All industries" ? searchParams.s : "";
  const filtered = Boolean(n || t || s);

  const nl = n.toLowerCase();
  const tl = t.toLowerCase();
  const matches = getSponsors().filter(
    (x) =>
      (!nl || x.organisationName.toLowerCase().includes(nl)) &&
      (!tl || `${x.town} ${x.county}`.toLowerCase().includes(tl)) &&
      (!s || x.industryCategory === s)
  );
  matches.sort((a, b) => (b.cos2025Total ?? 0) - (a.cos2025Total ?? 0) || a.organisationName.localeCompare(b.organisationName));
  const shown = matches.slice(0, PAGE);
  const counts = await openJobCounts(1500);

  const rows = shown.map((x) => {
    const jobs = counts.get(x.id) ?? 0;
    return {
      name: x.organisationName,
      href: `/sponsors/${x.id}`,
      town: x.town || "–",
      route: shortRoutes((x.routes?.length ? x.routes : [x.route]).filter(Boolean)),
      sector: x.industryCategory,
      rating: `${x.rating}-rated`,
      aRated: x.rating === "A",
      cos: x.cos2025Total ? x.cos2025Total.toLocaleString("en-GB") : x.cos2025SwSuppressed || x.cos2025GbmSuppressed ? "< 5" : "–",
      jobs: jobs ? `${jobs} ${jobs === 1 ? "job" : "jobs"}` : "",
      jobsHref: `/sponsors/${x.id}#live-jobs`,
    };
  });

  return (
    <EmployersView
      v={{
        n,
        t,
        s,
        industries: getIndustryList(),
        rows,
        heading: filtered
          ? `${matches.length.toLocaleString("en-GB")} ${matches.length === 1 ? "employer" : "employers"} found`
          : "Most active sponsors",
        subheading: filtered
          ? `Showing ${shown.length.toLocaleString("en-GB")} · sorted by Certificates of Sponsorship assigned in 2025 (historical)`
          : "Sorted by Certificates of Sponsorship assigned in 2025 (historical)",
        footnote:
          "Licence details from the Home Office Register of Licensed Sponsors (Open Government Licence v3.0). CoS figures are 2025 totals and don't show current vacancies. Open jobs come from each employer's own careers page.",
      }}
    />
  );
}
