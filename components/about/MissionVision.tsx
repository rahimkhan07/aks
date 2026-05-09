"use client";

import { motion } from "framer-motion";
import { Target, Eye, Compass } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "Our Mission",
    color: "#C9A84C",
    description:
      "To deliver transformative technology and engineering solutions that drive sustainable growth, operational excellence, and competitive advantage for our clients across the UAE and Middle East. We are committed to bridging the gap between cutting-edge innovation and real-world business challenges.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    color: "#00D4FF",
    description:
      "To be the most trusted and innovative technology partner in the Middle East — shaping the digital future of the region through intelligent solutions, deep expertise, and an unwavering commitment to client success and societal progress.",
  },
  {
    icon: Compass,
    title: "Our Purpose",
    color: "#00F5D4",
    description:
      "We exist to empower organizations with the technology they need to thrive in an increasingly digital world. Every solution we build is designed to create lasting value, foster innovation, and contribute to the UAE's vision of becoming a global technology hub.",
  },
];

export default function MissionVision() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group glass rounded-2xl p-8 card-hover relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}10 0%, transparent 70%)` }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${item.color}60, transparent)` }}
              />

              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
              >
                <item.icon size={26} style={{ color: item.color }} />
              </div>

              <h3 className="text-white font-bold text-xl mb-4">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
