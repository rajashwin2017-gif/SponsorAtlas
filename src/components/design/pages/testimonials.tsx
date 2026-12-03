"use client";

import { TestimonialsView } from "@/components/design/views/Testimonials";
import { usePostForm } from "@/components/design/use-post-form";

export function TestimonialsPage() {
  const form = usePostForm("/api/story", (fd) => ({
    name: fd.get("name"),
    role: fd.get("role"),
    story: fd.get("story"),
    consent: fd.get("consent") === "on",
  }));
  return <TestimonialsView v={form} />;
}
