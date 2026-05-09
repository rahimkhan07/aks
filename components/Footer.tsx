"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight, Send } from "lucide-react";

const services = [
  { label: "IT Solutions", href: "/services#it-solutions" },
  { label: "Engineering Consultancy", href: "/services#engineering" },
  { label: "AI Automation", href: "/services#ai-automation" },
  { label: "Cloud Services", href: "/services#cloud" },
  { label: "Cybersecurity", href: "/services#cybersecurity" },
  { label: "Data Analytics", href: "/services#data-analytics" },
  { label: "Smart Infrastructure", href: "/services#smart-infrastructure" },
  { label: "Enterprise Solutions", href: "/services#enterprise" },
];

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

// Social icons as SVG components since lucide-react v1 removed brand icons
const SocialIcon = ({ type }: { type: string }) => {
  const icons: Record<string, React.ReactNode> = {
    LinkedIn: <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
    Twitter: <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    Facebook: <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    Instagram: <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="#060910"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#060910" strokeWidth="2"/></svg>,
    YouTube: <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#060910"/></svg>,
  };
  return <>{icons[type]}</>;
};

const socials = [
  { type: "LinkedIn", href: "#", label: "LinkedIn" },
  { type: "Twitter", href: "#", label: "Twitter" },
  { type: "Facebook", href: "#", label: "Facebook" },
  { type: "Instagram", href: "#", label: "Instagram" },
  { type: "YouTube", href: "#", label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-[#060910] border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00D4FF]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 border-b border-white/5">
          {/* Company info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C] to-[#00D4FF] rounded-lg opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 40 40" className="w-8 h-8">
                    <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" fill="none" stroke="#C9A84C" strokeWidth="1.5" />
                    <polygon points="20,8 32,14 32,26 20,32 8,26 8,14" fill="none" stroke="#00D4FF" strokeWidth="1" opacity="0.6" />
                    <circle cx="20" cy="20" r="4" fill="#C9A84C" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="text-white font-bold text-sm leading-tight tracking-wide">TECHBIOMATIC</div>
                <div className="text-[#C9A84C] text-[10px] font-medium tracking-widest uppercase">Middle East</div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Engineering intelligent business solutions for the future. Premier technology and engineering company based in Dubai, UAE.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-white/50">
                <MapPin size={14} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <span>6th Floor, Meydan Grandstand, Meydan Road, Nad Al Sheba, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Phone size={14} className="text-[#C9A84C] shrink-0" />
                <a href="tel:+971526955656" className="hover:text-[#C9A84C] transition-colors">+971 52 695 5656</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Mail size={14} className="text-[#C9A84C] shrink-0" />
                <a href="mailto:info@techbiomatic.ae" className="hover:text-[#C9A84C] transition-colors">info@techbiomatic.ae</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Clock size={14} className="text-[#C9A84C] shrink-0" />
                <span>Mon–Fri: 9:00 AM – 6:00 PM GST</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-white/50 hover:text-[#C9A84C] transition-colors group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex items-center gap-2 text-sm text-white/50 hover:text-[#C9A84C] transition-colors group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Map */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Newsletter</h3>
            <p className="text-white/50 text-sm mb-4">
              Stay updated with the latest insights in technology and engineering.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-gold rounded-lg p-4 text-center"
              >
                <div className="text-[#C9A84C] font-semibold text-sm">Thank you for subscribing!</div>
                <div className="text-white/50 text-xs mt-1">We&apos;ll keep you updated.</div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="input-field text-sm flex-1"
                  required
                />
                <button
                  type="submit"
                  className="p-3 bg-gradient-to-r from-[#C9A84C] to-[#A07830] rounded-md hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all"
                >
                  <Send size={16} className="text-[#0A0E1A]" />
                </button>
              </form>
            )}

            {/* Mini Map */}
            <div className="mt-6 map-container h-32 overflow-hidden rounded-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178!2d55.3047!3d25.1512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69d5b5b5b5b5%3A0x0!2sMeydan+Grandstand!5e0!3m2!1sen!2sae!4v1"
                width="100%"
                height="128"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Techbiomatic Office Location"
              />
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/30 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Techbiomatic Middle East L.L.C-FZ. All rights reserved.
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all duration-300"
              >
                <SocialIcon type={social.type} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-white/30">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Service</Link>
            <span>·</span>
            <Link href="/sitemap.xml" className="hover:text-white/60 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
