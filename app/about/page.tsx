import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import MissionVision from "@/components/about/MissionVision";
import CompanyValues from "@/components/about/CompanyValues";
import CompanyTimeline from "@/components/about/CompanyTimeline";
import TeamSection from "@/components/about/TeamSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About Us | Techbiomatic Middle East",
  description:
    "Learn about Techbiomatic Middle East L.L.C-FZ — our story, mission, vision, values, and the expert team driving technology innovation in Dubai and the UAE.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <CompanyValues />
      <CompanyTimeline />
      <TeamSection />
      <CTASection />
    </>
  );
}
