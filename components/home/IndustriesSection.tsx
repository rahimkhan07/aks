"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building, Heart, Droplets, Landmark, Factory, Truck, Home, Building2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const industries = [
  { icon: Building, title: "Construction", desc: "Smart construction management and BIM solutions", color: "#C9A84C" },
  { icon: Heart, title: "Healthcare", desc: "Digital health platforms and medical IT systems", color: "#00D4FF" },
  { icon: Droplets, title: "Oil & Gas", desc: "Industrial automation and asset management", color: "#00F5D4" },
  { icon: Landmark, title: "Government", desc: "E-government and smart city platforms", color: "#C9A84C" },
  { icon: Factory, title: "Manufacturing", desc: "Industry 4.0 and smart factory solutions", color: "#00D4FF" },
  { icon: Truck, title: "Logistics", desc: "Supply chain optimization and fleet management", color: "#00F5D4" },
  { icon: Home, title: "Real Estate", desc: "PropTech and property management platforms", color: "#C9A84C" },
  { icon: Building2, title: "Smart Cities", desc: "Integrated urban technology infrastructure", color: "#00D4FF" },
];

export default function IndustriesSection() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#00D4FF]/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Industries We Serve"
          title="Transforming Every "
          highlight="Industry"
          description="Our expertise spans across diverse sectors, delivering specialized technology solutions that address unique industry challenges."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative glass rounded-xl p-6 text-center card-hover cursor-pointer overflow-hidden"
            >
              {/* Background on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-xl"
                style={{ background: `radial-gradient(circle at 50% 50%, ${industry.color}10 0%, transparent 70%)` }}
              />

              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${industry.color}15`, border: `1px solid ${industry.color}25` }}
              >
                <industry.icon size={24} style={{ color: industry.color }} />
              </div>

              <h3 className="text-white font-bold text-sm mb-2">{industry.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{industry.desc}</p>

              {/* Bottom border on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${industry.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link href="/industries" className="btn-outline inline-flex items-center gap-2">
            Explore All Industries
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
