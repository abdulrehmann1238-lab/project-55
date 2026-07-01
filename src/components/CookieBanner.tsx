"use client";

import React, { useState, useEffect } from "react";
import { Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consented = localStorage.getItem("pomy_cookies_consented");
    if (!consented) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (accept: boolean) => {
    setVisible(false);
    localStorage.setItem("pomy_cookies_consented", accept ? "accepted" : "declined");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-50 bg-white p-5 rounded-2xl border border-sand shadow-lg flex flex-col space-y-4"
        >
          <div className="flex items-start space-x-3">
            <div className="p-1.5 bg-pomy-blue-light text-pomy-blue rounded-lg shrink-0 mt-0.5">
              <Info className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-semibold text-charcoal">We value your privacy</h4>
              <p className="text-[11px] text-slate-grey leading-relaxed">
                Pomy utilizes cookies to remember your cart lists, wishlists, and ensure our simulated payment dashboard runs smoothly.
              </p>
            </div>
          </div>
          <div className="flex justify-end space-x-2.5">
            <button
              onClick={() => handleConsent(false)}
              className="px-3.5 py-1.5 rounded-xl border border-sand hover:bg-cream text-[10px] font-bold text-charcoal smooth-transition"
            >
              Essential Only
            </button>
            <button
              onClick={() => handleConsent(true)}
              className="px-4 py-1.5 rounded-xl bg-pomy-sage hover:bg-pomy-sage/90 text-[10px] font-bold text-white shadow-xs smooth-transition"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
