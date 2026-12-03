import type { Metadata } from "next";
import { QuizPage } from "@/components/design/pages/boards";

export const metadata: Metadata = {
  title: "Find countries to explore – quiz",
  description: "Answer four questions to see countries and routes you could explore. This is not a visa eligibility check.",
};

export default function Page() {
  return <QuizPage />;
}
