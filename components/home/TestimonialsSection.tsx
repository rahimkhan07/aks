"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const testimonials = [
  {
    name: "Ahmed Al Rashidi",
    role: "CTO, Emirates Infrastructure Group",
    company: "Emirates Infrastructure Group",
    rating: 5,
    text: "Techbiomatic delivered our smart city platform on time and exceeded all performance benchmarks. Their team's expertise in IoT and AI is truly world-class.",
  },
  {
    name: "Sarah Johnson",
    role: "VP Technology, Gulf Healthcare",
    company: "Gulf Healthcare",
    rating: 5,
    text: "The AI diagnostics platform they built has transformed our clinical workflows. Patient outcomes have improved significantly since deployment.",
  },
  {
    name: "Mohammed Al Farsi",
    role: "Director IT, Federal Government Entity",
    company: "UAE Federal Government",
    rating: 5,
    text: "Their ERP implementation was seamless. The team understood our unique government requirements and delivered a solution that truly works for us.",
  },
  {
    name: "Priya Sharma",
    role: "Head of Digital, Logistics Corp",
    company: "Gulf Logistics Corp",
    rating: 5,
    text: "The AI route optimizer reduced our operational costs by 35%. Techbiomatic's data science team is exceptional — they delivered beyond expectations.",
  },
  {
    name: "Khalid Al Mansoori",
    role: "CEO, Real Estate Developer",
    company: "Mansoori Properties",
    rating: 5,
    text: "From concept to deployment, Techbiomatic was a true partner. Their PropTech platform has modernized our entire property management operation.",
  },
];

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let pos = 0;
    const speed = 0.5;
    let animId: number;

    const animate = () => {
      pos -= speed;
      const totalWidth = track.scrollWidth / 2;
      if (Math.abs(pos) >= totalWidth) pos = 0;
      track.style.transform = `translateX(${pos}px)`;
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    const pause = () => cancelAnimationFrame(animId);
    const resume = () => { animId = requestAnimationFrame(animate); };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(animId);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Client Testimonials"
          title="What Our Clients "
          highlight="Say"
          description="Trusted by leading enterprises across the UAE and Middle East. Here's what they have to say about working with us."
        />
      </div>

      {/* Scrolling testimonials */}
      <div className="overflow-hidden">
        <div ref={trackRef} className="flex gap-6 w-max">
          {allTestimonials.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="w-80 glass rounded-xl p-6 shrink-0 relative"
            >
              <Quote size={24} className="text-[#C9A84C]/30 mb-4" />
              <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-3">{t.text}</p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={12} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#00D4FF] flex items-center justify-center text-[#0A0E1A] font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
