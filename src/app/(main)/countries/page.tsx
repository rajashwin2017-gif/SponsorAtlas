import type { Metadata } from "next";
import { CountriesPage } from "@/components/design/pages/boards";
import { getJobCountries } from "@/lib/jobs/store";

export const metadata: Metadata = {
  title: "Countries – work visas compared",
  description: "Compare work visas in 24 countries: who each country is hiring, the main visa routes, and whether there's a route for jobs without a degree.",
};

export const revalidate = 3600;

export default async function Page() {
  return <CountriesPage jobCountries={await getJobCountries()} />;
}
