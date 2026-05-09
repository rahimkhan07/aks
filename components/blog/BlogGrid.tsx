"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const categories = ["All", "AI & ML", "Cloud", "Cybersecurity", "Digital Transformation", "Engineering"];

const posts = [
  {
    title: "The Future of AI in UAE Enterprise: 2025 Outlook",
    category: "AI & ML",
    date: "May 2, 2025",
    readTime: "8 min read",
    excerpt: "As AI adoption accelerates across the UAE, enterprises are discovering new ways to leverage machine learning for competitive advantage. We explore the key trends shaping AI deployment in 2025.",
    featured: true,
    color: "#C9A84C",
  },
  {
    title: "Cloud Migration Best Practices for Middle East Enterprises",
    category: "Cloud",
    date: "Apr 28, 2025",
    readTime: "6 min read",
    excerpt: "Migrating to the cloud in the Middle East comes with unique considerations around data sovereignty, compliance, and connectivity. Here's our proven framework.",
    featured: false,
    color: "#00D4FF",
  },
  {
    title: "Cybersecurity in the Age of AI: New Threats, New Defenses",
    category: "Cybersecurity",
    date: "Apr 20, 2025",
    readTime: "7 min read",
    excerpt: "AI is transforming both the threat landscape and defensive capabilities. We examine how organizations can leverage AI-powered security while defending against AI-enabled attacks.",
    featured: false,
    color: "#00F5D4",
  },
  {
    title: "Dubai's Smart City Vision: Technology at the Core",
    category: "Digital Transformation",
    date: "Apr 15, 2025",
    readTime: "5 min read",
    excerpt: "Dubai's ambitious smart city initiatives are reshaping urban life. We explore the technology infrastructure powering this transformation and what it means for businesses.",
    featured: false,
    color: "#C9A84C",
  },
  {
    title: "Building Resilient IoT Infrastructure for Industrial Applications",
    category: "Engineering",
    date: "Apr 8, 2025",
    readTime: "9 min read",
    excerpt: "Industrial IoT deployments require a different approach to reliability and security. We share lessons learned from deploying IoT systems in oil & gas and manufacturing environments.",
    featured: false,
    color: "#00D4FF",
  },
  {
    title: "Data Analytics Maturity: Where Does Your Organization Stand?",
    category: "Digital Transformation",
    date: "Apr 1, 2025",
    readTime: "6 min read",
    excerpt: "Most organizations are sitting on a goldmine of untapped data. We present a practical framework for assessing and advancing your data analytics maturity.",
    featured: false,
    color: "#00F5D4",
  },
  {
    title: "Generative AI for Enterprise: Practical Applications in 2025",
    category: "AI & ML",
    date: "Mar 25, 2025",
    readTime: "8 min read",
    excerpt: "Beyond the hype, generative AI is delivering real business value. We explore practical enterprise use cases that are generating measurable ROI today.",
    featured: false,
    color: "#C9A84C",
  },
  {
    title: "Zero Trust Security Architecture for UAE Organizations",
    category: "Cybersecurity",
    date: "Mar 18, 2025",
    readTime: "7 min read",
    excerpt: "Zero Trust is no longer optional for organizations handling sensitive data. We provide a practical roadmap for implementing Zero Trust in the UAE regulatory context.",
    featured: false,
    color: "#00D4FF",
  },
];

export default function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = posts.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section className="relative section-padding bg-[#060910] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search + Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#C9A84C] to-[#A07830] text-[#0A0E1A]"
                    : "glass text-white/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured post */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mb-8 card-hover cursor-pointer group relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(circle at 0% 0%, ${featured.color}08 0%, transparent 60%)` }}
            />
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div
                className="w-full md:w-64 h-48 rounded-xl flex items-center justify-center text-4xl font-black shrink-0"
                style={{ background: `${featured.color}15`, border: `1px solid ${featured.color}20`, color: featured.color }}
              >
                FEATURED
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: `${featured.color}20`, color: featured.color }}
                  >
                    {featured.category}
                  </span>
                  <span className="text-white/30 text-xs">Featured</span>
                </div>
                <h2 className="text-white font-black text-2xl mb-3 group-hover:text-[#C9A84C] transition-colors">{featured.title}</h2>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-white/30 text-xs">
                  <span className="flex items-center gap-1"><Calendar size={11} /> {featured.date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {featured.readTime}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group glass rounded-xl overflow-hidden card-hover cursor-pointer"
            >
              <div
                className="h-40 flex items-center justify-center text-2xl font-black"
                style={{ background: `linear-gradient(135deg, ${post.color}20 0%, #060910 100%)`, color: post.color }}
              >
                {post.category}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: `${post.color}15`, color: post.color }}
                  >
                    {post.category}
                  </span>
                </div>
                <h3 className="text-white font-bold text-sm mb-2 group-hover:text-[#C9A84C] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-white/30 text-xs">
                    <span className="flex items-center gap-1"><Calendar size={10} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
                  </div>
                  <ArrowRight size={14} className="text-[#C9A84C] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-white/40">
            No articles found matching your search.
          </div>
        )}
      </div>
    </section>
  );
}
