"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const NewsletterPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed or signed up
    const hasSeen = localStorage.getItem("pomy_newsletter_dismissed");
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 5000); // Trigger after 5s

      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    localStorage.setItem("pomy_newsletter_dismissed", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      localStorage.setItem("pomy_newsletter_dismissed", "true");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-xs">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="absolute inset-0"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-cream border border-sand shadow-2xl p-8 z-10 flex flex-col items-center text-center"
          >
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-grey/60 hover:text-charcoal hover:bg-white smooth-transition"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Decorative Icon */}
            <div className="w-14 h-14 bg-pomy-blue-light text-pomy-blue rounded-2xl flex items-center justify-center mb-5 shadow-2xs">
              <Mail className="h-6 w-6" />
            </div>

            {/* Content */}
            {!submitted ? (
              <>
                <h3 className="text-xl font-display font-bold text-charcoal">
                  Join the Pomy Family
                </h3>
                <p className="text-xs text-slate-grey mt-2 mb-6 max-w-[280px] leading-relaxed">
                  Subscribe to receive screen-free developmental templates, storybook drafts, and early launch offers.
                </p>

                <form onSubmit={handleSubmit} className="w-full space-y-3">
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs py-3.5 px-4 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage focus:ring-0 text-charcoal"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg smooth-transition"
                  >
                    Subscribe & Save 10%
                  </button>
                </form>
                
                <p className="text-[9px] text-slate-grey/60 mt-4 leading-relaxed">
                  By joining, you consent to our privacy policies. We dispatch only quality notes. No spam.
                </p>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 py-4"
              >
                <div className="w-12 h-12 bg-pomy-sage-light text-pomy-sage rounded-full flex items-center justify-center mx-auto mb-2">
                  <Gift className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-display font-bold text-charcoal">
                  You&rsquo;re Registered!
                </h3>
                <p className="text-xs text-slate-grey leading-relaxed">
                  Check your inbox for download templates. Use code below at checkout:
                </p>
                <div className="p-3 bg-white border border-dashed border-pomy-sage text-pomy-sage font-bold tracking-widest rounded-xl text-base w-full max-w-[200px] mx-auto select-all">
                  POMY10
                </div>
                <button
                  onClick={handleDismiss}
                  className="px-6 py-2 border border-sand hover:border-slate-grey rounded-xl text-xs font-semibold text-charcoal transition-colors"
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
