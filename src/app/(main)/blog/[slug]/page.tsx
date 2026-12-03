import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/design/views/BlogPost";
import { ArticleView } from "@/components/design/article-view";
import { BLOG_POSTS, FEATURED_SLUG, getArticle } from "@/lib/blog";

export function generateStaticParams() {
  return [{ slug: FEATURED_SLUG }, ...BLOG_POSTS.map((p) => ({ slug: p.slug }))];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === FEATURED_SLUG) {
    return {
      title: "How to spot a fake UK sponsorship job offer",
      description: "The warning signs to look for before you share documents or pay anything, and how to check an offer properly.",
    };
  }
  const a = getArticle(params.slug);
  return a ? { title: a.title, description: a.intro } : { title: "Article not found" };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (params.slug === FEATURED_SLUG) return <BlogPostView />;
  const a = getArticle(params.slug);
  if (!a) notFound();
  return <ArticleView a={a} />;
}
