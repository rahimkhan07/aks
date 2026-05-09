"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Briefcase, ChevronDown, Upload, X } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const positions = [
  { title: "Senior AI/ML Engineer", dept: "AI Division", type: "Full-time", location: "Dubai, UAE", level: "Senior" },
  { title: "Cloud Solutions Architect", dept: "Cloud Services", type: "Full-time", location: "Dubai, UAE", level: "Senior" },
  { title: "Cybersecurity Analyst", dept: "Security", type: "Full-time", location: "Dubai, UAE", level: "Mid-level" },
  { title: "Full Stack Developer", dept: "Engineering", type: "Full-time", location: "Dubai, UAE", level: "Mid-level" },
  { title: "IoT Systems Engineer", dept: "Smart Infrastructure", type: "Full-time", location: "Dubai, UAE", level: "Senior" },
  { title: "Data Engineer", dept: "Data Analytics", type: "Full-time", location: "Dubai, UAE", level: "Mid-level" },
  { title: "Project Manager", dept: "Operations", type: "Full-time", location: "Dubai, UAE", level: "Senior" },
  { title: "Business Development Manager", dept: "Sales", type: "Full-time", location: "Dubai, UAE", level: "Senior" },
];

export default function OpenPositions() {
  const [applyFor, setApplyFor] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setApplyFor(null); }, 3000);
  };

  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Open Positions"
          title="Current "
          highlight="Opportunities"
          description="We're always looking for talented individuals to join our growing team. Explore our current openings below."
        />

        <div className="space-y-3">
          {positions.map((pos, i) => (
            <motion.div
              key={pos.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-hover"
            >
              <div>
                <h3 className="text-white font-bold text-base mb-1">{pos.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Briefcase size={11} /> {pos.dept}</span>
                  <span className="flex items-center gap-1"><MapPin size={11} /> {pos.location}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {pos.type}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#C9A84C]/10 text-[#C9A84C]">{pos.level}</span>
                </div>
              </div>
              <button
                onClick={() => setApplyFor(pos.title)}
                className="btn-primary text-sm whitespace-nowrap shrink-0"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {applyFor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setApplyFor(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl p-8 max-w-lg w-full relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setApplyFor(null)} className="absolute top-4 right-4 text-white/40 hover:text-white">
                <X size={20} />
              </button>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🎉</div>
                  <h3 className="text-white font-bold text-xl mb-2">Application Submitted!</h3>
                  <p className="text-white/60 text-sm">We&apos;ll review your application and get back to you within 3-5 business days.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-white font-black text-xl mb-1">Apply for Position</h2>
                  <p className="text-[#C9A84C] text-sm mb-6">{applyFor}</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      className="input-field"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address *"
                      className="input-field"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="input-field"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <textarea
                      placeholder="Cover Letter / Message"
                      rows={4}
                      className="input-field resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                    <label className="flex items-center gap-3 p-4 glass rounded-lg cursor-pointer hover:border-[#C9A84C]/30 transition-colors border border-white/10">
                      <Upload size={18} className="text-[#C9A84C]" />
                      <span className="text-white/60 text-sm">Upload CV / Resume (PDF, DOC)</span>
                      <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                    </label>
                    <button type="submit" className="btn-primary w-full">
                      Submit Application
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
