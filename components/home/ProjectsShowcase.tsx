"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const categories = ["All", "AI & Automation", "Cloud", "Infrastructure", "Enterprise"];

const projects = [
  {
    title: "Smart City Command Center",
    category: "Infrastructure",
    description: "Integrated IoT platform managing city-wide infrastructure for a major UAE municipality.",
    tags: ["IoT", "AI", "Dashboard"],
    color: "#C9A84C",
  },
  {
    title: "Healthcare AI Diagnostics",
    category: "AI & Automation",
    description: "Machine learning platform for medical image analysis deployed across 5 hospitals.",
    tags: ["ML", "Healthcare", "Python"],
    color: "#00D4FF",
  },
  {
    title: "Enterprise Cloud Migration",
    category: "Cloud",
    description: "Full-scale migration of 200+ applications to AWS for a leading financial institution.",
    tags: ["AWS", "DevOps", "Security"],
    color: "#00F5D4",
  },
  {
    title: "Oil & Gas SCADA System",
    category: "Infrastructure",
    description: "Real-time monitoring and control system for offshore oil platform operations.",
    tags: ["SCADA", "IoT", "Safety"],
    color: "#C9A84C",
  },
  {
    title: "Government ERP Platform",
    category: "Enterprise",
    description: "Comprehensive ERP solution streamlining operations for a federal government entity.",
    tags: ["ERP", "Integration", "Analytics"],
    color: "#00D4FF",
  },
  {
    title: "Logistics AI Optimizer",
    category: "AI & Automation",
    description: "AI-powered route optimization reducing delivery costs by 35% for a logistics giant.",
    tags: ["AI", "Optimization", "API"],
    color: "#00F5D4",
  },
];

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#00D4FF]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Our Work"
          title="Featured "
          highlight="Projects"
          description="A selection of our most impactful technology and engineering projects delivered across the UAE and Middle East."
        />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[#C9A84C] to-[#A07830] text-[#0A0E1A] shadow-lg shadow-[#C9A84C]/20"
                  : "glass text-white/60 hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group glass rounded-xl overflow-hidden card-hover"
              >
                {/* Project image placeholder */}
                <div
                  className="h-48 relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}20 0%, #0A0E1A 100%)` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center"
                      style={{ background: `${project.color}20`, border: `1px solid ${project.color}30` }}
                    >
                      <div className="text-3xl font-black" style={{ color: project.color }}>
                        {project.title.charAt(0)}
                      </div>
                    </div>
                  </div>
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[#0A0E1A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center gap-2 text-white font-semibold text-sm">
                      <ExternalLink size={16} />
                      View Project
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-white font-bold text-base mb-2">{project.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md"
                        style={{ background: `${project.color}10`, color: `${project.color}`, border: `1px solid ${project.color}20` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/projects" className="btn-primary inline-flex items-center gap-2">
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
