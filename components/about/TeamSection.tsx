"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const team = [
  { name: "Ahmad Al Rashid", role: "Chief Executive Officer", dept: "Leadership", initials: "AR" },
  { name: "Sarah Mitchell", role: "Chief Technology Officer", dept: "Technology", initials: "SM" },
  { name: "Mohammed Al Farsi", role: "VP Engineering", dept: "Engineering", initials: "MF" },
  { name: "Priya Sharma", role: "Head of AI & Data", dept: "AI Division", initials: "PS" },
  { name: "James Wilson", role: "Head of Cloud Services", dept: "Cloud", initials: "JW" },
  { name: "Fatima Al Zaabi", role: "Head of Cybersecurity", dept: "Security", initials: "FZ" },
  { name: "Raj Patel", role: "Head of Enterprise Solutions", dept: "Enterprise", initials: "RP" },
  { name: "Layla Hassan", role: "Head of Client Success", dept: "Operations", initials: "LH" },
];

const gradients = [
  "from-[#C9A84C] to-[#A07830]",
  "from-[#00D4FF] to-[#0099BB]",
  "from-[#00F5D4] to-[#00B89A]",
  "from-[#C9A84C] to-[#00D4FF]",
];

export default function TeamSection() {
  return (
    <section className="relative section-padding bg-[#0A0E1A] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Leadership Team"
          title="The Experts Behind "
          highlight="Our Success"
          description="Our leadership team brings decades of combined experience in technology, engineering, and business transformation."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group glass rounded-xl p-6 text-center card-hover"
            >
              {/* Avatar */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center mx-auto mb-4 text-[#0A0E1A] font-black text-lg group-hover:scale-110 transition-transform duration-300`}>
                {member.initials}
              </div>

              <h3 className="text-white font-bold text-sm mb-1">{member.name}</h3>
              <div className="text-[#C9A84C] text-xs font-medium mb-1">{member.role}</div>
              <div className="text-white/30 text-xs mb-4">{member.dept}</div>

              {/* Social links */}
              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a href="#" className="w-7 h-7 glass rounded-md flex items-center justify-center text-white/50 hover:text-[#C9A84C] transition-colors">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="#" className="w-7 h-7 glass rounded-md flex items-center justify-center text-white/50 hover:text-[#C9A84C] transition-colors">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
