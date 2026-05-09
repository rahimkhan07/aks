"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const benefits = [
  { title: "Competitive Salary", desc: "Market-leading compensation packages reviewed annually", icon: "💰" },
  { title: "Health Insurance", desc: "Comprehensive medical, dental, and vision coverage", icon: "🏥" },
  { title: "Annual Leave", desc: "30 days annual leave plus UAE public holidays", icon: "🌴" },
  { title: "Learning Budget", desc: "AED 10,000 annual budget for certifications and courses", icon: "📚" },
  { title: "Flexible Hours", desc: "Flexible start/end times and hybrid work options", icon: "⏰" },
  { title: "Team Events", desc: "Regular team outings, celebrations, and company retreats", icon: "🎉" },
  { title: "Career Growth", desc: "Clear career paths with mentorship and promotion opportunities", icon: "📈" },
  { title: "Modern Office", desc: "Premium workspace at Meydan Grandstand, Dubai", icon: "🏢" },
];

export default function BenefitsSection() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Benefits & Perks"
          title="Why Work at "
          highlight="Techbiomatic"
          description="We invest in our people because they are our greatest asset. Here's what you can expect when you join our team."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-xl p-5 text-center card-hover group"
            >
              <div className="text-3xl mb-3">{benefit.icon}</div>
              <h3 className="text-white font-bold text-sm mb-1 group-hover:text-[#C9A84C] transition-colors">{benefit.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
