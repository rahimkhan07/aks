"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const milestones = [
  { year: "2019", title: "Company Founded", desc: "Techbiomatic Middle East established in Dubai Free Zone with a vision to transform enterprise technology." },
  { year: "2020", title: "First Major Contract", desc: "Secured first government enterprise contract, delivering a comprehensive IT infrastructure overhaul." },
  { year: "2021", title: "AI Division Launch", desc: "Launched dedicated AI & Machine Learning division, delivering first AI automation projects." },
  { year: "2022", title: "Regional Expansion", desc: "Expanded operations across UAE, serving clients in Abu Dhabi, Sharjah, and beyond." },
  { year: "2023", title: "Cloud Partnership", desc: "Achieved AWS Advanced Partner and Microsoft Gold Partner status, strengthening cloud capabilities." },
  { year: "2024", title: "Smart Cities Focus", desc: "Launched Smart Cities practice, winning major IoT infrastructure contracts across the UAE." },
];

export default function CompanyTimeline() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Our Journey"
          title="A Timeline of "
          highlight="Growth"
          description="From a startup vision to a leading technology company — our journey of innovation and impact."
        />

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-8">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="glass rounded-xl p-6 card-hover">
                    <div className="text-[#C9A84C] font-black text-2xl mb-2">{milestone.year}</div>
                    <h3 className="text-white font-bold text-base mb-2">{milestone.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full bg-[#C9A84C] border-4 border-[#060910] shrink-0 relative z-10">
                  <div className="absolute inset-0 rounded-full bg-[#C9A84C] animate-ping opacity-30" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
