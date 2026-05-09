"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const technologies = [
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Google Cloud", category: "Cloud" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "AI/ML" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "PyTorch", category: "AI/ML" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "Docker", category: "DevOps" },
  { name: "Terraform", category: "DevOps" },
  { name: "SAP", category: "Enterprise" },
  { name: "Salesforce", category: "Enterprise" },
  { name: "Oracle", category: "Enterprise" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "Cisco", category: "Network" },
  { name: "Palo Alto", category: "Security" },
];

const categoryColors: Record<string, string> = {
  Cloud: "#C9A84C",
  Frontend: "#00D4FF",
  Backend: "#00F5D4",
  "AI/ML": "#C9A84C",
  DevOps: "#00D4FF",
  Enterprise: "#00F5D4",
  Database: "#C9A84C",
  Network: "#00D4FF",
  Security: "#00F5D4",
};

export default function TechStack() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Technology Stack"
          title="Powered by Industry-Leading "
          highlight="Technologies"
          description="We work with the world's best technology platforms and frameworks to deliver robust, scalable solutions."
        />

        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group glass rounded-lg px-4 py-3 flex items-center gap-2 card-hover cursor-default"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: categoryColors[tech.category] || "#C9A84C" }}
              />
              <span className="text-white/70 text-sm font-medium group-hover:text-white transition-colors">{tech.name}</span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: `${categoryColors[tech.category] || "#C9A84C"}15`,
                  color: categoryColors[tech.category] || "#C9A84C",
                }}
              >
                {tech.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
