"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Sparkles, ArrowRight, ShieldCheck, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function OrderSuccessPage() {
  const router = useRouter();
  const { activeOrder, user } = useApp();
  const [pointsEarned, setPointsEarned] = useState(0);

  // Fallback mock order if user refreshed or navigated directly
  const displayOrder = activeOrder || (user?.orders[0]) || {
    id: "POMY-9481",
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    items: [],
    subtotal: 0,
    total: 39,
    discount: 0,
    shipping: 5,
    giftWrapping: false,
    trackingNumber: "TRK-981249A",
    address: {
      fullName: "Sophie Bennett",
      street: "Bredgade 24, Flat 3B",
      city: "Copenhagen",
      postalCode: "1260",
      country: "Denmark"
    }
  };

  useEffect(() => {
    // 1. Fire canvas confetti for high-end feel
    confetti({
      particleCount: 140,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#A4C3D2", "#F28482", "#81B29A", "#FED166", "#FAF9F5"]
    });

    // 2. Animate points calculation
    const points = Math.round(displayOrder.total * 10);
    let start = 0;
    const interval = setInterval(() => {
      start += Math.ceil(points / 30);
      if (start >= points) {
        setPointsEarned(points);
        clearInterval(interval);
      } else {
        setPointsEarned(start);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [displayOrder]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24 text-center">
      
      {/* Success Badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="w-20 h-20 bg-pomy-sage-light text-pomy-sage rounded-[28px] border border-pomy-sage/20 flex items-center justify-center mx-auto mb-8 shadow-xs"
      >
        <Sparkles className="h-10 w-10 animate-pulse" />
      </motion.div>

      {/* Main headings */}
      <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal tracking-tight">
        Adventure Confirmed!
      </h1>
      <p className="text-sm text-slate-grey mt-3 leading-relaxed max-w-md mx-auto">
        Thank you for choosing slow Waldorf & Montessori parenting. Your order code is <span className="font-bold text-charcoal">{displayOrder.id}</span>.
      </p>

      {/* Rewards Stars Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-3xl border border-sand shadow-2xs mt-10 mb-8 space-y-3 max-w-md mx-auto"
      >
        <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase">Pomy Stars Loyalty Club</h3>
        <p className="text-3xl font-extrabold text-pomy-coral font-display">+{pointsEarned}</p>
        <p className="text-[11px] text-slate-grey leading-relaxed">
          ✨ You just earned new points! Your total is now <b>{user?.points || 1250} Pomy Stars</b>. Redeem them on upcoming guides or printable items.
        </p>
      </motion.div>

      {/* Shipping Address Fallback Details */}
      <div className="bg-white/50 p-6 rounded-3xl border border-sand max-w-md mx-auto text-left text-xs leading-relaxed space-y-4 mb-10">
        <div className="flex items-start space-x-2.5">
          <MapPin className="h-4.5 w-4.5 text-pomy-blue shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Delivering to:</h4>
            <p className="text-slate-grey mt-0.5">
              {displayOrder.address.fullName}<br />
              {displayOrder.address.street}, {displayOrder.address.city}, {displayOrder.address.postalCode}, {displayOrder.address.country}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-2.5 pt-3 border-t border-sand">
          <ShieldCheck className="h-4.5 w-4.5 text-pomy-sage shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Tracking Number:</h4>
            <p className="text-slate-grey mt-0.5 font-mono">{displayOrder.trackingNumber}</p>
          </div>
        </div>
      </div>

      {/* Navigation actions */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
        <Link
          href={`/order-tracking?trackingNumber=${displayOrder.trackingNumber}`}
          className="px-6 py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 smooth-transition"
        >
          <span>Track Order Timeline</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/shop"
          className="px-6 py-3.5 bg-white hover:bg-cream border border-sand text-charcoal font-bold rounded-xl text-xs shadow-2xs hover:shadow-xs smooth-transition"
        >
          Browse Playroom
        </Link>
      </div>

    </div>
  );
}
