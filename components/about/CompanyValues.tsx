"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const values = [
  { title: "Innovation", desc: "We continuously push boundaries and embrace emerging technologies to deliver forward-thinking solutions.", emoji: "🚀" },
  { title: "Integrity", desc: "We operate with complete transparency, honesty, and ethical standards in every client engagement.", emoji: "🛡️" },
  { title: "Excellence", desc: "We hold ourselves to the highest standards of quality, precision, and professional delivery.", emoji: "⭐" },
  { title: "Collaboration", desc: "We work as true partners with our clients, fostering open communication and shared success.", emoji: "🤝" },
  { title: "Agility", desc: "We adapt quickly to changing requirements and market dynamics to deliver timely, relevant solutions.", emoji: "⚡" },
  { title: "Impact", desc: "Every solution we build is designed to create measurable, lasting positive impact for our clients.", emoji: "🎯" },
];

export default function CompanyValues() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 hex-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Our Values"
          title="The Principles That "
          highlight="Guide Us"
          description="Our core values define who we are and how we work. They are the foundation of every decision, every solution, and every client relationship."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group glass rounded-xl p-6 card-hover text-center"
            >
              <div className="text-4xl mb-4">{value.emoji}</div>
              <h3 className="text-white font-bold text-base mb-2 group-hover:text-[#C9A84C] transition-colors">{value.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
