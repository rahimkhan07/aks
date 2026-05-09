"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0E1A]">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 via-transparent to-[#00D4FF]/10" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        {/* Animated orbs */}
        <motion.div
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#C9A84C]/15 rounded-full blur-[80px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#00D4FF]/15 rounded-full blur-[80px]"
          animate={{ scale: [1.3, 1, 1.3], opacity: [0.8, 0.5, 0.8] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="tag mb-6 inline-flex">Ready to Transform?</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Let&apos;s Build the{" "}
            <span className="gradient-text">Future Together</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Partner with Techbiomatic Middle East to unlock the full potential of technology for your business. Our experts are ready to design your digital transformation journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary flex items-center gap-2 text-base">
              Start Your Project
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/971526955656"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-semibold text-base hover:bg-[#25D366]/20 transition-all"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-12 border-t border-white/5">
            {["ISO Certified", "UAE Licensed", "24/7 Support", "NDA Protected"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/40 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
