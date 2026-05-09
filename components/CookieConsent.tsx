"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="cookie-consent"
        >
          <div className="glass rounded-xl p-5 border border-white/10 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                <Cookie size={18} className="text-[#C9A84C]" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-sm mb-1">We use cookies</h3>
                <p className="text-white/50 text-xs leading-relaxed">
                  We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. By clicking &quot;Accept&quot;, you consent to our use of cookies.
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={accept}
                    className="px-4 py-2 bg-gradient-to-r from-[#C9A84C] to-[#A07830] text-[#0A0E1A] text-xs font-bold rounded-md hover:shadow-lg transition-all"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={decline}
                    className="px-4 py-2 glass text-white/60 text-xs font-medium rounded-md hover:text-white transition-all"
                  >
                    Decline
                  </button>
                </div>
              </div>
              <button
                onClick={decline}
                className="text-white/30 hover:text-white/60 transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
