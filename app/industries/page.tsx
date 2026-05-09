import type { Metadata } from "next";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesGrid from "@/components/industries/IndustriesGrid";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Industries | Techbiomatic Middle East",
  description:
    "Technology and engineering solutions for construction, healthcare, oil & gas, government, manufacturing, logistics, real estate, and smart cities in the UAE.",
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <IndustriesGrid />
      <CTASection />
    </>
  );
}
