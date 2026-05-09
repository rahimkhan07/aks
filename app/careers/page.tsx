import type { Metadata } from "next";
import CareersHero from "@/components/careers/CareersHero";
import OpenPositions from "@/components/careers/OpenPositions";
import CultureSection from "@/components/careers/CultureSection";
import BenefitsSection from "@/components/careers/BenefitsSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Careers | Techbiomatic Middle East",
  description:
    "Join Techbiomatic Middle East — build your career in technology and engineering at one of Dubai's most innovative companies. Explore open positions and apply today.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <OpenPositions />
      <CultureSection />
      <BenefitsSection />
      <CTASection />
    </>
  );
}
