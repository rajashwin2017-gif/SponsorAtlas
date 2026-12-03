import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryGuidePage } from "@/components/design/pages/boards";
import { getJobCountries } from "@/lib/jobs/store";

const GUIDES: Record<string, { code: string; name: string }> = {
  uk: { code: "UK", name: "the UK" },
  ireland: { code: "IE", name: "Ireland" },
  canada: { code: "CA", name: "Canada" },
  australia: { code: "AU", name: "Australia" },
  germany: { code: "DE", name: "Germany" },
};

export const revalidate = 3600;

export function generateStaticParams() {
  return Object.keys(GUIDES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = GUIDES[params.slug];
  return g
    ? { title: `Work in ${g.name} – country guide`, description: `Visa routes, salary rules and how it usually works if you want to work in ${g.name}.` }
    : { title: "Country guide" };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const g = GUIDES[params.slug];
  if (!g) notFound();
  return <CountryGuidePage country={g.code} jobCountries={await getJobCountries()} />;
}
