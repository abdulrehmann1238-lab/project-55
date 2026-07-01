"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { mockRecentPurchases } from "../data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export const RecentPurchaseNotification: React.FC = () => {
  const [activeAlert, setActiveAlert] = useState<typeof mockRecentPurchases[0] | null>(null);

  useEffect(() => {
    // Initial trigger after 12 seconds
    const initialTimer = setTimeout(() => {
      triggerNotification();
    }, 12000);

    // Set recurring timer
    const intervalTimer = setInterval(() => {
      triggerNotification();
    }, 28000); // Trigger every 28s

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  const triggerNotification = () => {
    // Select random item
    const randomIndex = Math.floor(Math.random() * mockRecentPurchases.length);
    setActiveAlert(mockRecentPurchases[randomIndex]);

    // Hide after 5.5 seconds
    setTimeout(() => {
      setActiveAlert(null);
    }, 5500);
  };

  return (
    <AnimatePresence>
      {activeAlert && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="fixed bottom-6 left-6 z-40 bg-white p-3.5 pr-5 rounded-2xl border border-sand shadow-lg flex items-center space-x-3.5 max-w-sm hidden md:flex"
        >
          <div className="p-2.5 bg-pomy-sage-light text-pomy-sage rounded-xl flex items-center justify-center shrink-0">
            <ShoppingBag className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-charcoal leading-snug">
              <span className="font-semibold">{activeAlert.name}</span> from {activeAlert.city}
            </p>
            <p className="text-[10px] text-slate-grey font-medium mt-0.5 truncate max-w-[200px]">
              purchased <span className="font-bold">{activeAlert.product}</span>
            </p>
            <span className="text-[9px] text-slate-grey/60 mt-1 block">
              {activeAlert.timeAgo}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
