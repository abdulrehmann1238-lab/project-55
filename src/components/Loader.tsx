"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(1);

  useEffect(() => {
    // Satisfying organic loading progress speed
    const duration = 3800; // 3.8s total
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + step * (0.8 + Math.random() * 0.4), 100);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600); // Small pause at 100% for satisfaction
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Update animation stage based on progress
  useEffect(() => {
    if (progress < 25) setStage(1);      // Sun rising & clouds
    else if (progress < 50) setStage(2); // Trees & blocks assembling
    else if (progress < 75) setStage(3); // Paper airplane flying & Pomy Mascot drawing
    else setStage(4);                    // Pomy letters pop & butterfly
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream overflow-hidden"
      exit={{ 
        opacity: 0, 
        scale: 1.05,
        filter: "blur(10px)",
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
      }}
    >
      {/* Soft Background Moving Blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-pomy-blue-light blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -20, 30, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-pomy-peach-light blur-3xl"
        />
      </div>

      {/* Cinematic Paper World Canvas */}
      <div className="relative w-full max-w-lg h-96 flex items-center justify-center">
        {/* 1. Warm Rising Sun */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute top-[20%] w-24 h-24 rounded-full bg-pomy-yellow opacity-70 blur-[1px]"
        />

        {/* 2. Floating Clouds */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Cloud Left */}
          <motion.svg
            width="80"
            height="50"
            viewBox="0 0 100 60"
            fill="#FFFFFF"
            className="absolute left-[10%] top-[30%] drop-shadow-sm opacity-90"
            animate={{ x: [0, 15, 0], y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M 20 40 a 20 20 0 0 1 20 -20 a 22 22 0 0 1 30 -5 a 18 18 0 0 1 20 15 a 15 15 0 0 1 -10 20 h -60 a 12 12 0 0 1 0 -10 z" />
          </motion.svg>

          {/* Cloud Right */}
          <motion.svg
            width="100"
            height="62"
            viewBox="0 0 100 60"
            fill="#FFFFFF"
            className="absolute right-[8%] top-[20%] drop-shadow-sm opacity-85"
            animate={{ x: [0, -20, 0], y: [0, 6, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M 20 40 a 20 20 0 0 1 20 -20 a 22 22 0 0 1 30 -5 a 18 18 0 0 1 20 15 a 15 15 0 0 1 -10 20 h -60 a 12 12 0 0 1 0 -10 z" />
          </motion.svg>
        </div>

        {/* 3. Growing Montessori Trees (SVG) */}
        <AnimatePresence>
          {stage >= 2 && (
            <div className="absolute bottom-[15%] left-[15%] right-[15%] h-24 flex justify-between items-end pointer-events-none">
              {/* Left Tree */}
              <motion.svg
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 80, damping: 12 }}
                className="origin-bottom w-12 h-20"
                viewBox="0 0 40 70"
              >
                {/* Trunk */}
                <rect x="18" y="40" width="4" height="30" fill="#EAE3D9" rx="2" />
                {/* Leaves Layer 1 */}
                <path d="M 20 5 L 38 42 L 2 42 Z" fill="#81B29A" />
                <path d="M 20 15 L 34 40 L 6 40 Z" fill="#9CC5B2" />
              </motion.svg>

              {/* Right Tree */}
              <motion.svg
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 70, damping: 10, delay: 0.15 }}
                className="origin-bottom w-14 h-24"
                viewBox="0 0 40 70"
              >
                <rect x="18" y="35" width="4" height="35" fill="#EAE3D9" rx="2" />
                <circle cx="20" cy="25" r="22" fill="#81B29A" />
                <circle cx="20" cy="25" r="16" fill="#A8DADC" opacity="0.6" />
              </motion.svg>
            </div>
          )}
        </AnimatePresence>

        {/* 4. Assembling Toy Building Blocks */}
        <AnimatePresence>
          {stage >= 2 && (
            <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-32 h-20 flex flex-col justify-end items-center pointer-events-none">
              {/* Base block */}
              <motion.div
                initial={{ y: 50, scale: 0 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
                className="w-24 h-6 bg-pomy-blue rounded-md shadow-sm border border-white/40 flex justify-around items-center px-2"
              >
                <div className="w-2 h-2 rounded-full bg-white/50" />
                <div className="w-2 h-2 rounded-full bg-white/50" />
                <div className="w-2 h-2 rounded-full bg-white/50" />
              </motion.div>

              {/* Middle block */}
              <motion.div
                initial={{ y: 50, scale: 0 }}
                animate={{ y: -4, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
                className="w-16 h-6 bg-pomy-coral rounded-md shadow-sm border border-white/40 z-10"
              />

              {/* Top Triangle Block */}
              <motion.svg
                initial={{ y: 50, scale: 0 }}
                animate={{ y: -8, scale: 1 }}
                transition={{ type: "spring", stiffness: 140, damping: 10, delay: 0.4 }}
                className="w-10 h-8 drop-shadow-sm z-20"
                viewBox="0 0 40 30"
              >
                <path d="M 20 0 L 40 30 L 0 30 Z" fill="#FED166" />
              </motion.svg>
            </div>
          )}
        </AnimatePresence>

        {/* 5. Flying Paper Airplane */}
        <AnimatePresence>
          {stage >= 3 && (
            <motion.div
              initial={{ x: -160, y: 30, rotate: 15 }}
              animate={{ 
                x: [ -160, 20, 160 ], 
                y: [ 40, -40, -10 ], 
                rotate: [ 15, -10, 5 ] 
              }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="absolute z-30 pointer-events-none"
            >
              <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                {/* Paper airplane vector shape */}
                <path d="M 0 15 L 40 0 L 15 20 Z" fill="#FFFFFF" className="drop-shadow-sm" />
                <path d="M 15 20 L 40 0 L 18 24 Z" fill="#EAE3D9" />
                <path d="M 15 20 L 18 24 L 17 30 Z" fill="#BFC0C0" />
              </svg>
              {/* Airplane Wind Trail */}
              <motion.svg 
                width="80" 
                height="20" 
                viewBox="0 0 80 20" 
                className="absolute right-[100%] top-[40%] origin-right"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: [0.6, 0] }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                <path d="M 0 10 Q 40 0, 80 10" stroke="#EAE3D9" strokeWidth="2" strokeDasharray="4 4" fill="none" />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 6. Pomy Bear Mascot Drawing */}
        <div className="absolute -top-[12%] flex flex-col items-center justify-center pointer-events-none">
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="z-30">
            {/* Mascot Head Outline Drawing */}
            <motion.path
              d="M 20 40 C 20 25, 30 20, 50 20 C 70 20, 80 25, 80 40 C 80 60, 75 75, 50 75 C 25 75, 20 60, 20 40 Z"
              stroke="#2E3A3F"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={stage >= 3 ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            {/* Bear Ear Left */}
            <motion.path
              d="M 25 25 C 20 20, 15 25, 17 32 C 18 35, 23 37, 27 34"
              stroke="#2E3A3F"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={stage >= 3 ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            />
            {/* Bear Ear Right */}
            <motion.path
              d="M 75 25 C 80 20, 85 25, 83 32 C 82 35, 77 37, 73 34"
              stroke="#2E3A3F"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={stage >= 3 ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            />
            {/* Heart Nose */}
            <motion.path
              d="M 47 48 L 53 48 L 50 52 Z"
              fill="#F28482"
              initial={{ scale: 0, opacity: 0 }}
              animate={stage >= 4 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: 1 }}
            />
            {/* Blushing cheeks */}
            <motion.circle
              cx="32"
              cy="52"
              r="4"
              fill="#F7D1CD"
              initial={{ opacity: 0 }}
              animate={stage >= 4 ? { opacity: 0.8 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            />
            <motion.circle
              cx="68"
              cy="52"
              r="4"
              fill="#F7D1CD"
              initial={{ opacity: 0 }}
              animate={stage >= 4 ? { opacity: 0.8 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            />
            {/* Eyes */}
            <motion.circle
              cx="40"
              cy="43"
              r="2"
              fill="#2E3A3F"
              initial={{ scale: 0 }}
              animate={stage >= 4 ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
            />
            <motion.circle
              cx="60"
              cy="43"
              r="2"
              fill="#2E3A3F"
              initial={{ scale: 0 }}
              animate={stage >= 4 ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
            />
          </svg>
        </div>

        {/* 7. Twinkling Stars */}
        <div className="absolute inset-0 pointer-events-none">
          {[
            { top: "15%", left: "20%", delay: 0.2 },
            { top: "10%", left: "45%", delay: 0.5 },
            { top: "25%", left: "75%", delay: 0.8 },
          ].map((star, idx) => (
            <motion.svg
              key={idx}
              className="absolute w-4 h-4 text-pomy-yellow"
              style={{ top: star.top, left: star.left }}
              viewBox="0 0 24 24"
              fill="currentColor"
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: star.delay }}
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </motion.svg>
          ))}
        </div>

        {/* 8. Flapping Butterly */}
        <AnimatePresence>
          {stage >= 4 && (
            <motion.div
              initial={{ x: 80, y: 20, opacity: 0 }}
              animate={{ 
                x: [80, 50, 20], 
                y: [20, 0, 10], 
                opacity: 1 
              }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              className="absolute right-[25%] top-[40%] z-20 pointer-events-none flex"
            >
              {/* Left Wing */}
              <motion.div
                animate={{ rotateY: [0, 75, 0] }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="w-3 h-4 bg-pomy-peach rounded-l-full origin-right"
              />
              {/* Right Wing */}
              <motion.div
                animate={{ rotateY: [0, -75, 0] }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="w-3 h-4 bg-pomy-peach rounded-r-full origin-left"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Satisfying Loading Text / Brand Reveal */}
      <div className="flex flex-col items-center mt-6">
        {/* Pomy letters block reveal */}
        <div className="flex space-x-2 mb-4 overflow-hidden h-14 items-center">
          {["P", "o", "m", "y"].map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: 50, opacity: 0, scale: 0.8 }}
              animate={stage >= 4 ? { y: 0, opacity: 1, scale: 1 } : { y: 50, opacity: 0, scale: 0.8 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 10,
                delay: index * 0.1,
              }}
              className="text-4xl md:text-5xl font-display font-bold text-charcoal bg-white w-12 md:w-14 h-12 md:h-14 rounded-xl flex items-center justify-center shadow-md border border-sand"
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Brand Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={stage >= 4 ? { opacity: 0.6 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm font-sans tracking-widest uppercase text-slate-grey"
        >
          natural play • lifelong learning
        </motion.p>

        {/* Progress Bar Container */}
        <div className="mt-8 w-64 h-[6px] bg-sand rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-pomy-sage rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Loading percentage text */}
        <span className="mt-2 text-xs font-mono text-slate-grey opacity-60">
          {Math.floor(progress)}%
        </span>
      </div>
    </motion.div>
  );
};
