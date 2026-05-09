"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const steps = [
  { num: "01", title: "Discovery", desc: "We start by deeply understanding your business, challenges, and goals through structured workshops and analysis." },
  { num: "02", title: "Strategy", desc: "Our experts design a tailored technology roadmap aligned with your business objectives and budget." },
  { num: "03", title: "Design", desc: "We architect scalable, secure solutions with detailed technical specifications and prototypes." },
  { num: "04", title: "Development", desc: "Agile development with regular sprints, demos, and feedback loops to ensure alignment throughout." },
  { num: "05", title: "Deployment", desc: "Rigorous testing, staged rollout, and seamless go-live with minimal business disruption." },
  { num: "06", title: "Support", desc: "Ongoing monitoring, optimization, and 24/7 support to ensure peak performance post-launch." },
];

export default function ProcessSection() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Our Process"
          title="How We "
          highlight="Deliver"
          description="A proven, structured approach that ensures every project is delivered on time, on budget, and to the highest quality standards."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#C9A84C]/30 to-transparent z-0" />
              )}

              <div className="glass rounded-xl p-5 text-center relative z-10 card-hover group">
                <div className="text-3xl font-black gradient-text-gold mb-3">{step.num}</div>
                <h3 className="text-white font-bold text-sm mb-2 group-hover:text-[#C9A84C] transition-colors">{step.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
