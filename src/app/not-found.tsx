"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CloudRain } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 py-16">
      
      {/* 404 Mascot Box */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 10 }}
        className="w-24 h-24 bg-pomy-coral-light text-pomy-coral rounded-[32px] border border-pomy-coral/20 flex items-center justify-center mb-8 shadow-xs"
      >
        <CloudRain className="h-10 w-10 animate-bounce" />
      </motion.div>

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal tracking-tight">
        Lost in the Clouds
      </h1>
      <p className="text-xs sm:text-sm text-slate-grey mt-3 leading-relaxed max-w-sm">
        Oops! The play area you are looking for has floated away. Let&rsquo;s fly the paper airplane back to the safety zone.
      </p>

      {/* Paper airplane illustration */}
      <div className="relative my-10 h-16 w-32 flex items-center justify-center">
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-10, 10, -10],
            rotate: [10, -10, 10]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
            <path d="M 0 15 L 40 0 L 15 20 Z" fill="#F28482" />
            <path d="M 15 20 L 40 0 L 18 24 Z" fill="#F7D1CD" />
          </svg>
        </motion.div>
      </div>

      <Link
        href="/"
        className="px-6 py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-2 smooth-transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Homepage</span>
      </Link>

    </div>
  );
}
