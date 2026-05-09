"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const values = [
  { emoji: "🚀", title: "Innovation Culture", desc: "We encourage bold ideas and provide the resources to bring them to life." },
  { emoji: "🌍", title: "Diverse & Inclusive", desc: "A multicultural team from 20+ nationalities, united by a shared passion for technology." },
  { emoji: "📈", title: "Growth Mindset", desc: "Continuous learning, certifications, and career development are core to who we are." },
  { emoji: "🤝", title: "Collaborative Spirit", desc: "We work as one team, sharing knowledge and supporting each other to succeed." },
  { emoji: "⚖️", title: "Work-Life Balance", desc: "Flexible working arrangements and a culture that respects personal time." },
  { emoji: "🏆", title: "Recognition", desc: "We celebrate achievements and recognize the contributions of every team member." },
];

export default function CultureSection() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Our Culture"
          title="A Place Where You Can "
          highlight="Thrive"
          description="We've built a culture where talented people do their best work, grow their careers, and make a real impact."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 text-center card-hover group"
            >
              <div className="text-4xl mb-4">{v.emoji}</div>
              <h3 className="text-white font-bold text-sm mb-2 group-hover:text-[#C9A84C] transition-colors">{v.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
