"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Monitor, Cpu, Cloud, Shield, BarChart3, Building2, Wifi, Cog } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    icon: Monitor,
    title: "IT Solutions",
    description: "End-to-end IT infrastructure, software development, and managed services tailored for enterprise needs.",
    href: "/services#it-solutions",
    color: "#C9A84C",
  },
  {
    icon: Cog,
    title: "Engineering Consultancy",
    description: "Expert engineering consulting across civil, mechanical, and systems engineering disciplines.",
    href: "/services#engineering",
    color: "#00D4FF",
  },
  {
    icon: Cpu,
    title: "AI Automation",
    description: "Intelligent automation solutions powered by machine learning and artificial intelligence.",
    href: "/services#ai-automation",
    color: "#00F5D4",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Scalable cloud infrastructure, migration, and optimization on AWS, Azure, and Google Cloud.",
    href: "/services#cloud",
    color: "#C9A84C",
  },
  {
    icon: Building2,
    title: "Enterprise Solutions",
    description: "Comprehensive ERP, CRM, and business process management solutions for large organizations.",
    href: "/services#enterprise",
    color: "#00D4FF",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Advanced threat protection, compliance, and security operations center services.",
    href: "/services#cybersecurity",
    color: "#00F5D4",
  },
  {
    icon: Wifi,
    title: "Smart Infrastructure",
    description: "IoT-enabled smart building, city, and industrial infrastructure solutions.",
    href: "/services#smart-infrastructure",
    color: "#C9A84C",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Business intelligence, data warehousing, and advanced analytics for data-driven decisions.",
    href: "/services#data-analytics",
    color: "#00D4FF",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hex-grid opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="What We Do"
          title="Comprehensive Technology "
          highlight="Services"
          description="From AI automation to enterprise IT, we deliver end-to-end technology solutions that power the businesses of tomorrow."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${service.color}15 0%, transparent 70%)`,
                }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
              >
                <service.icon size={22} style={{ color: service.color }} />
              </div>

              <h3 className="text-white font-bold text-base mb-2 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <Link
                href={service.href}
                className="flex items-center gap-1 text-xs font-semibold transition-all duration-300"
                style={{ color: service.color }}
              >
                Learn More
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/services" className="btn-outline inline-flex items-center gap-2">
            View All Services
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
