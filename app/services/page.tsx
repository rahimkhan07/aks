import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesList from "@/components/services/ServicesList";
import ProcessSection from "@/components/services/ProcessSection";
import TechStack from "@/components/services/TechStack";
import ServicesFAQ from "@/components/services/ServicesFAQ";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Services | Techbiomatic Middle East",
  description:
    "Comprehensive technology and engineering services: IT solutions, AI automation, cloud services, cybersecurity, data analytics, smart infrastructure, and enterprise solutions in Dubai, UAE.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ProcessSection />
      <TechStack />
      <ServicesFAQ />
      <CTASection />
    </>
  );
}
