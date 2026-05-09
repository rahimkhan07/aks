"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Globe, Users, Zap } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";

const stats = [
  { end: 200, suffix: "+", label: "Projects Completed" },
  { end: 50, suffix: "+", label: "Clients Served" },
  { end: 12, suffix: "+", label: "Industries Covered" },
  { end: 5, suffix: "+", label: "Years of Excellence" },
];

const highlights = [
  { icon: Award, title: "ISO Certified", desc: "International quality standards" },
  { icon: Globe, title: "UAE Based", desc: "Meydan, Dubai headquarters" },
  { icon: Users, title: "Expert Team", desc: "50+ certified professionals" },
  { icon: Zap, title: "Fast Delivery", desc: "Agile project execution" },
];

export default function AboutPreview() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <SectionHeader
              tag="About Techbiomatic"
              title="Pioneering Technology & Engineering in the "
              highlight="Middle East"
              centered={false}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 leading-relaxed mb-6"
            >
              Techbiomatic Middle East L.L.C-FZ is a premier technology and engineering company headquartered at Meydan Grandstand, Dubai. We deliver intelligent, scalable, and future-ready solutions that empower enterprises across the UAE and the broader Middle East region.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/60 leading-relaxed mb-8"
            >
              Our mission is to bridge the gap between cutting-edge technology and real-world business challenges, delivering measurable outcomes through innovation, expertise, and unwavering commitment to excellence.
            </motion.p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                    <item.icon size={16} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{item.title}</div>
                    <div className="text-white/40 text-xs">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/about" className="btn-primary inline-flex items-center gap-2">
                Discover Our Story
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          {/* Right: Stats + Visual */}
          <div>
            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 mb-6"
            >
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat) => (
                  <AnimatedCounter
                    key={stat.label}
                    end={stat.end}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                ))}
              </div>
            </motion.div>

            {/* Mission & Vision cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="glass-gold rounded-xl p-5"
              >
                <div className="text-[#C9A84C] font-bold text-sm mb-2 tracking-wider uppercase">Mission</div>
                <p className="text-white/60 text-xs leading-relaxed">
                  To deliver transformative technology solutions that drive sustainable growth and competitive advantage for our clients.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="glass rounded-xl p-5 border border-[#00D4FF]/10"
              >
                <div className="text-[#00D4FF] font-bold text-sm mb-2 tracking-wider uppercase">Vision</div>
                <p className="text-white/60 text-xs leading-relaxed">
                  To be the most trusted technology partner in the Middle East, shaping the digital future of the region.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
