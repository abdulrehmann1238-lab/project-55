"use client";

import React, { useEffect, useState } from "react";
import { Loader } from "@/components/Loader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { CookieBanner } from "@/components/CookieBanner";
import { RecentPurchaseNotification } from "@/components/RecentPurchaseNotification";
import { AnimatePresence, motion } from "framer-motion";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session storage to play loading sequence only on first visit
    const hasVisited = sessionStorage.getItem("pomy_visited");
    if (hasVisited === "true") {
      setLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
    sessionStorage.setItem("pomy_visited", "true");
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="min-h-screen flex flex-col"
        >
          {/* Universal Sticky Header */}
          <Header />

          {/* Page Content wrapper */}
          <main className="flex-grow">
            {children}
          </main>

          {/* Universal Footer */}
          <Footer />

          {/* Slide-out Cart Panel */}
          <CartDrawer />

          {/* Automated Micro Interactions */}
          <NewsletterPopup />
          <CookieBanner />
          <RecentPurchaseNotification />
        </motion.div>
      )}
    </>
  );
}
