import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesSection from "@/components/home/ServicesSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Techbiomatic Middle East | Engineering Intelligent Business Solutions",
  description:
    "Premier Dubai technology & engineering company. AI automation, IT solutions, cloud services, cybersecurity, and enterprise digital transformation across UAE and Middle East.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUs />
      <ProjectsShowcase />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
