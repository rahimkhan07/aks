import type { Metadata } from "next";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Projects | Techbiomatic Middle East",
  description:
    "Explore our portfolio of technology and engineering projects delivered across the UAE and Middle East — from smart cities to AI platforms and enterprise solutions.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGallery />
      <CTASection />
    </>
  );
}
