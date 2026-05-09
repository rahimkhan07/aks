"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const faqs = [
  {
    q: "What industries does Techbiomatic serve?",
    a: "We serve a wide range of industries including construction, healthcare, oil & gas, government, manufacturing, logistics, real estate, and smart cities. Our solutions are tailored to the specific needs and regulations of each sector.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope and complexity. Small projects may take 4-8 weeks, while large enterprise implementations can span 6-18 months. We provide detailed project plans with clear milestones during the discovery phase.",
  },
  {
    q: "Do you offer post-deployment support?",
    a: "Yes, we offer comprehensive post-deployment support including 24/7 monitoring, SLA-backed response times, regular maintenance, and continuous optimization. We offer flexible support packages to match your needs.",
  },
  {
    q: "Can you integrate with our existing systems?",
    a: "Absolutely. We specialize in system integration and have extensive experience connecting new solutions with legacy systems, third-party platforms, and enterprise applications through APIs and middleware.",
  },
  {
    q: "Are your solutions compliant with UAE regulations?",
    a: "Yes, all our solutions are designed with UAE regulatory compliance in mind, including TDRA guidelines, UAE data protection laws, and industry-specific regulations. We also support international standards like ISO 27001 and GDPR.",
  },
  {
    q: "What is your pricing model?",
    a: "We offer flexible pricing models including fixed-price projects, time & materials, and managed service retainers. We provide detailed proposals after the discovery phase to ensure complete transparency.",
  },
];

export default function ServicesFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="FAQ"
          title="Frequently Asked "
          highlight="Questions"
          description="Everything you need to know about working with Techbiomatic Middle East."
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-[#C9A84C] shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
