"use client";

// Client wrappers that run each design board's own logic script and render
// its view. Pages pass real data in through props where the board allows it.

import { useDC } from "@/components/design/dc-runtime";
import { BlogLogic } from "@/components/design/logic/Blog";
import { CheckDetailsLogic } from "@/components/design/logic/CheckDetails";
import { CheckReportLogic } from "@/components/design/logic/CheckReport";
import { CountriesLogic } from "@/components/design/logic/Countries";
import { CountryGuideLogic } from "@/components/design/logic/CountryGuide";
import { NoDegreeLogic } from "@/components/design/logic/NoDegree";
import { QuizLogic } from "@/components/design/logic/Quiz";
import { BlogView } from "@/components/design/views/Blog";
import { CheckDetailsView } from "@/components/design/views/CheckDetails";
import { CheckReportView } from "@/components/design/views/CheckReport";
import { CountriesView } from "@/components/design/views/Countries";
import { CountryGuideView } from "@/components/design/views/CountryGuide";
import { NoDegreeView } from "@/components/design/views/NoDegree";
import { QuizView } from "@/components/design/views/Quiz";
import { BLOG_POSTS } from "@/lib/blog";

export function BlogPage() {
  const v = useDC(BlogLogic);
  const posts = (v.posts ?? []).map((p: any, i: number) => ({ ...p, href: `/blog/${BLOG_POSTS[i]?.slug ?? ""}` }));
  return <BlogView v={{ ...v, posts }} />;
}

export function NoDegreePage() {
  return <NoDegreeView v={useDC(NoDegreeLogic)} />;
}

export function CountriesPage({ jobCountries }: { jobCountries: string[] }) {
  return <CountriesView v={useDC(CountriesLogic, { jobCountries })} />;
}

export function CountryGuidePage({ country, jobCountries }: { country: string; jobCountries: string[] }) {
  return <CountryGuideView v={useDC(CountryGuideLogic, { country, jobCountries })} />;
}

export function QuizPage() {
  return <QuizView v={useDC(QuizLogic)} />;
}

export function CheckDetailsPage() {
  return <CheckDetailsView v={useDC(CheckDetailsLogic)} />;
}

export function CheckReportPage() {
  return <CheckReportView v={useDC(CheckReportLogic)} />;
}
