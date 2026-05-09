"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-[#0A0E1A]">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C9A84C]/8 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="tag mb-6 inline-flex">About Us</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Pioneering Technology &{" "}
            <span className="gradient-text-gold">Engineering Excellence</span>
            {" "}in the UAE
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-3xl mx-auto">
            Techbiomatic Middle East L.L.C-FZ is a premier technology and engineering company headquartered at Meydan Grandstand, Dubai. We are dedicated to delivering intelligent, scalable, and future-ready solutions that empower enterprises across the UAE and the broader Middle East region.
          </p>
        </motion.div>

        {/* Office showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 glass rounded-2xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: "Headquarters", value: "Meydan Grandstand, Dubai" },
            { label: "Established", value: "Dubai, UAE" },
            { label: "License Type", value: "L.L.C-FZ (Free Zone)" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase mb-2">{item.label}</div>
              <div className="text-white font-bold text-lg">{item.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
