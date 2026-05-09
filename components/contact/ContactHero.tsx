"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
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
          <span className="tag mb-6 inline-flex">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Let&apos;s Start a{" "}
            <span className="gradient-text-gold">Conversation</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-3xl mx-auto">
            Ready to transform your business with technology? Our team of experts is here to help. Reach out and we&apos;ll respond within 24 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
