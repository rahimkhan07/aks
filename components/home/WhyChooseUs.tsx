"use client";

import { motion } from "framer-motion";
import { Lightbulb, MapPin, Zap, Headphones, Users, Brain } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We stay ahead of technology trends, bringing the latest innovations to solve your business challenges.",
    color: "#C9A84C",
  },
  {
    icon: MapPin,
    title: "UAE Expertise",
    description: "Deep understanding of the UAE market, regulations, and business culture built over years of local experience.",
    color: "#00D4FF",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile methodologies and experienced teams ensure rapid project delivery without compromising quality.",
    color: "#00F5D4",
  },
  {
    icon: Headphones,
    title: "Enterprise Support",
    description: "24/7 dedicated support with SLA-backed response times and proactive monitoring for critical systems.",
    color: "#C9A84C",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "50+ certified professionals with expertise across technology, engineering, and business domains.",
    color: "#00D4FF",
  },
  {
    icon: Brain,
    title: "Smart Solutions",
    description: "AI-powered, data-driven solutions that continuously learn and adapt to your evolving business needs.",
    color: "#00F5D4",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 hex-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C9A84C]/4 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Why Techbiomatic"
          title="The Competitive Edge You "
          highlight="Deserve"
          description="We combine technical excellence with deep industry knowledge to deliver solutions that create lasting competitive advantages."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative glass rounded-xl p-7 card-hover overflow-hidden"
            >
              {/* Number */}
              <div className="absolute top-4 right-4 text-5xl font-black text-white/3 select-none">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Hover gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
                style={{ background: `radial-gradient(circle at 0% 0%, ${feature.color}10 0%, transparent 60%)` }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
              >
                <feature.icon size={22} style={{ color: feature.color }} />
              </div>

              <h3 className="text-white font-bold text-lg mb-3">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
