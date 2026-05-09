"use client";

import { motion } from "framer-motion";
import { Monitor, Cog, Cpu, Cloud, Building2, Shield, Wifi, BarChart3, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "it-solutions",
    icon: Monitor,
    title: "IT Solutions",
    color: "#C9A84C",
    description: "Comprehensive IT infrastructure design, implementation, and managed services. We build robust, scalable technology foundations that support your business growth.",
    benefits: [
      "Network infrastructure design & deployment",
      "Software development & integration",
      "IT managed services & support",
      "Digital workplace transformation",
      "IT strategy & consulting",
    ],
  },
  {
    id: "engineering",
    icon: Cog,
    title: "Engineering Consultancy",
    color: "#00D4FF",
    description: "Expert engineering consulting across civil, mechanical, electrical, and systems engineering. We provide technical expertise that bridges the gap between design and execution.",
    benefits: [
      "Systems engineering & architecture",
      "Technical feasibility studies",
      "Project management & oversight",
      "Quality assurance & compliance",
      "Engineering documentation",
    ],
  },
  {
    id: "ai-automation",
    icon: Cpu,
    title: "AI & Automation",
    color: "#00F5D4",
    description: "Intelligent automation solutions powered by machine learning, natural language processing, and computer vision. Transform repetitive processes into intelligent workflows.",
    benefits: [
      "Machine learning model development",
      "Robotic process automation (RPA)",
      "Natural language processing",
      "Computer vision solutions",
      "Predictive analytics",
    ],
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Services",
    color: "#C9A84C",
    description: "End-to-end cloud solutions on AWS, Azure, and Google Cloud. From migration strategy to ongoing optimization, we maximize your cloud investment.",
    benefits: [
      "Cloud migration & modernization",
      "Multi-cloud architecture",
      "Cloud security & compliance",
      "Cost optimization",
      "DevOps & CI/CD pipelines",
    ],
  },
  {
    id: "enterprise",
    icon: Building2,
    title: "Enterprise Solutions",
    color: "#00D4FF",
    description: "Comprehensive ERP, CRM, and business process management solutions. We implement and customize enterprise platforms that streamline operations at scale.",
    benefits: [
      "ERP implementation & customization",
      "CRM & customer experience platforms",
      "Business process automation",
      "System integration & APIs",
      "Enterprise mobility solutions",
    ],
  },
  {
    id: "cybersecurity",
    icon: Shield,
    title: "Cybersecurity",
    color: "#00F5D4",
    description: "Advanced threat protection, compliance management, and security operations. We protect your digital assets with enterprise-grade security frameworks.",
    benefits: [
      "Security operations center (SOC)",
      "Penetration testing & vulnerability assessment",
      "Compliance & risk management",
      "Identity & access management",
      "Incident response & recovery",
    ],
  },
  {
    id: "smart-infrastructure",
    icon: Wifi,
    title: "Smart Infrastructure",
    color: "#C9A84C",
    description: "IoT-enabled smart building, city, and industrial infrastructure solutions. We connect physical assets to digital intelligence for operational excellence.",
    benefits: [
      "IoT platform development",
      "Smart building management",
      "Industrial automation (IIoT)",
      "SCADA & control systems",
      "Predictive maintenance",
    ],
  },
  {
    id: "data-analytics",
    icon: BarChart3,
    title: "Data Analytics",
    color: "#00D4FF",
    description: "Business intelligence, data warehousing, and advanced analytics. We transform raw data into actionable insights that drive strategic decision-making.",
    benefits: [
      "Data warehouse & lake architecture",
      "Business intelligence dashboards",
      "Advanced analytics & reporting",
      "Data governance & quality",
      "Real-time analytics platforms",
    ],
  },
];

export default function ServicesList() {
  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
                >
                  <service.icon size={26} style={{ color: service.color }} />
                </div>
                <h2 className="text-3xl font-black text-white mb-4">{service.title}</h2>
                <p className="text-white/60 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-sm text-white/70">
                      <CheckCircle2 size={16} style={{ color: service.color }} className="shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-sm">
                  Get a Quote
                </Link>
              </div>

              <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div
                  className="glass rounded-2xl p-10 flex items-center justify-center min-h-[280px] relative overflow-hidden"
                  style={{ border: `1px solid ${service.color}20` }}
                >
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${service.color}10 0%, transparent 70%)` }}
                  />
                  <div
                    className="w-32 h-32 rounded-3xl flex items-center justify-center relative"
                    style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
                  >
                    <service.icon size={56} style={{ color: service.color }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
