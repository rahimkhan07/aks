import type { Metadata } from "next";
import BlogHero from "@/components/blog/BlogHero";
import BlogGrid from "@/components/blog/BlogGrid";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Blog & Insights | Techbiomatic Middle East",
  description:
    "Technology insights, engineering trends, and digital transformation stories from the experts at Techbiomatic Middle East. Stay ahead with our latest articles.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
      <CTASection />
    </>
  );
}
