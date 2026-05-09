"use client";

import { motion } from "framer-motion";

export default function ProjectsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-[#0A0E1A]">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C9A84C]/8 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="tag mb-6 inline-flex">Our Portfolio</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Projects That{" "}
            <span className="gradient-text-gold">Define Excellence</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-3xl mx-auto">
            A showcase of our most impactful technology and engineering projects. Each project represents our commitment to innovation, quality, and measurable business outcomes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
