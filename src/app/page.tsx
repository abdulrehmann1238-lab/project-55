"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Star, Award, Heart, CheckCircle2, ChevronRight, BookOpen } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { mockProducts, mockBlogPosts } from "@/data/mockData";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const router = useRouter();

  // Mouse Parallax coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 15 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Calculate coordinates relative to screen center (-0.5 to 0.5)
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x * 50); // Translate up to 50px
      mouseY.set(y * 50);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Statistics counters
  const [stats, setStats] = useState({ families: 0, eco: 0, products: 0 });
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      setStats({
        families: Math.min(Math.round((12800 / steps) * stepCount), 12800),
        eco: Math.min(Math.round((100 / steps) * stepCount), 100),
        products: Math.min(Math.round((35 / steps) * stepCount), 35),
      });

      if (stepCount >= steps) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Filter bestseller lists
  const bestsellerProducts = mockProducts.filter((p) => p.isBestSeller).slice(0, 3);

  // Philosophy Cards state
  const [activePhilosophy, setActivePhilosophy] = useState(0);
  const philosophies = [
    {
      title: "Sensory Engagement",
      desc: "Tactile materials, weight relations, and raw timber textures provide children with multi-dimensional cognitive references, boosting synaptic loops naturally.",
      color: "bg-pomy-blue-light/60",
      accent: "text-pomy-blue"
    },
    {
      title: "Self-Correction",
      desc: "Montessori objects are self-correcting. If a planet peg doesn't match the slot, the puzzle highlights it physically—letting children solve problems without adult instructions.",
      color: "bg-pomy-coral-light/60",
      accent: "text-pomy-coral"
    },
    {
      title: "Active Agency",
      desc: "No battery packs, flashing lights, or digital sounds. Our toys do not play by themselves. Your child is the active driver, sparking organic attention levels.",
      color: "bg-pomy-sage-light/60",
      accent: "text-pomy-sage"
    }
  ];

  return (
    <div className="overflow-hidden">
      
      {/* 1. HERO CANVAS SECTION */}
      <section className="relative bg-cream pt-8 pb-16 sm:pb-24 border-b border-sand">
        {/* Parallax Background Blobs */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute -top-[10%] -left-[10%] w-[45%] h-[45%] rounded-full bg-pomy-blue-light/40 blur-3xl pointer-events-none"
        />
        <motion.div
          style={{ x: useSpring(mouseX, { stiffness: 40, damping: 18 }), y: useSpring(mouseY, { stiffness: 40, damping: 18 }) }}
          className="absolute bottom-[5%] right-[5%] w-[40%] h-[40%] rounded-full bg-pomy-peach-light/50 blur-3xl pointer-events-none"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-sand text-xs font-bold text-slate-grey shadow-3xs uppercase tracking-wider">
                <Star className="h-3.5 w-3.5 fill-pomy-yellow text-pomy-yellow" />
                <span>Premium Montessori Play</span>
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-charcoal tracking-tight leading-[1.08]">
                Tactile play.<br />
                Natural learning.<br />
                <span className="text-pomy-sage">Handcrafted</span> joy.
              </h1>
              
              <p className="text-sm sm:text-base text-slate-grey leading-relaxed max-w-lg mx-auto lg:mx-0">
                A Waldorf and Montessori inspired digital boutique of organic cotton clothing, developmental puzzles, canvas bags, and wooden blocks designed for raw curiosity.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-3">
                <Link
                  href="/shop"
                  className="px-8 py-4 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-sm shadow-md hover:shadow-lg flex items-center justify-center space-x-2 smooth-transition"
                >
                  <span>Explore Playgrounds</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 bg-white hover:bg-cream border border-sand text-charcoal font-bold rounded-xl text-sm shadow-2xs hover:shadow-xs smooth-transition"
                >
                  Our Philosophy
                </Link>
              </div>

              {/* Minimal Trust Flags */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-sand max-w-md mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="text-xs font-bold text-charcoal">FSC Certified</p>
                  <p className="text-[10px] text-slate-grey">Sustainable beechwood</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-xs font-bold text-charcoal">Saliva Safe</p>
                  <p className="text-[10px] text-slate-grey">Water-based stains</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-xs font-bold text-charcoal">Eco Delivery</p>
                  <p className="text-[10px] text-slate-grey">Carbon neutral carrier</p>
                </div>
              </div>
            </div>

            {/* Right Illustration Column (Custom SVG) */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="w-full max-w-md aspect-square bg-white rounded-[40px] border border-sand shadow-sm p-8 flex items-center justify-center relative overflow-hidden"
              >
                {/* SVG Landscape Illustration */}
                <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
                  {/* Rising Sun */}
                  <circle cx="200" cy="180" r="80" fill="#FED166" opacity="0.4" />
                  
                  {/* Mountains (Paper Cutout Style) */}
                  <path d="M50 300 L180 180 L280 270 Z" fill="#E8F1F5" />
                  <path d="M150 300 L280 160 L380 250 Z" fill="#F0F7F7" opacity="0.8" />
                  <path d="M100 300 L230 190 L320 280 Z" fill="#EAF2EE" opacity="0.6" />

                  {/* Little Clouds */}
                  <g fill="#FFFFFF" opacity="0.9">
                    <path d="M 50 120 a 15 15 0 0 1 15 -15 a 17 17 0 0 1 22 -3 a 14 14 0 0 1 15 11 a 11 11 0 0 1 -7 15 h -45 a 9 9 0 0 1 0 -8 z" />
                    <path d="M 280 90 a 15 15 0 0 1 15 -15 a 17 17 0 0 1 22 -3 a 14 14 0 0 1 15 11 a 11 11 0 0 1 -7 15 h -45 a 9 9 0 0 1 0 -8 z" />
                  </g>

                  {/* Play blocks stacking */}
                  <rect x="230" y="240" width="60" height="20" rx="4" fill="#A4C3D2" />
                  <rect x="245" y="222" width="40" height="18" rx="4" fill="#F28482" />
                  <path d="M 265 195 L 285 220 L 245 220 Z" fill="#FED166" />

                  {/* Tiny paper airplane */}
                  <path d="M 80 150 L 130 130 L 105 160 Z" fill="#FFFFFF" stroke="#BFC0C0" strokeWidth="1" />
                  <path d="M 105 160 L 130 130 L 108 165 Z" fill="#EAE3D9" />

                  {/* Cute teddy bear mascot sitting */}
                  <g transform="translate(100, 210)">
                    {/* Head */}
                    <circle cx="50" cy="50" r="24" fill="#EAE3D9" stroke="#2E3A3F" strokeWidth="2.5" />
                    {/* Left Ear */}
                    <circle cx="30" cy="34" r="8" fill="#EAE3D9" stroke="#2E3A3F" strokeWidth="2.5" />
                    <circle cx="30" cy="34" r="4" fill="#F7D1CD" />
                    {/* Right Ear */}
                    <circle cx="70" cy="34" r="8" fill="#EAE3D9" stroke="#2E3A3F" strokeWidth="2.5" />
                    <circle cx="70" cy="34" r="4" fill="#F7D1CD" />
                    {/* Snout */}
                    <ellipse cx="50" cy="56" rx="8" ry="6" fill="#FFFFFF" stroke="#2E3A3F" strokeWidth="1.5" />
                    <polygon points="48,54 52,54 50,57" fill="#F28482" />
                    {/* Eyes */}
                    <circle cx="42" cy="48" r="2.5" fill="#2E3A3F" />
                    <circle cx="58" cy="48" r="2.5" fill="#2E3A3F" />
                    {/* Cheeks blush */}
                    <circle cx="35" cy="53" r="3.5" fill="#F7D1CD" opacity="0.7" />
                    <circle cx="65" cy="53" r="3.5" fill="#F7D1CD" opacity="0.7" />
                    {/* Body */}
                    <path d="M35 74 C35 65, 65 65, 65 74 L 65 90 C 65 90, 50 95, 35 90 Z" fill="#EAE3D9" stroke="#2E3A3F" strokeWidth="2.5" />
                    <path d="M 42 70 Q 50 78, 58 70" stroke="#F28482" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </g>
                </svg>

                {/* Floating tags */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-8 left-8 bg-white border border-sand p-2 px-3.5 rounded-2xl flex items-center space-x-2 shadow-2xs"
                >
                  <Award className="h-4.5 w-4.5 text-pomy-coral" />
                  <span className="text-[10px] font-bold text-charcoal">Design Winner</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-8 right-8 bg-white border border-sand p-2 px-3.5 rounded-2xl flex items-center space-x-2 shadow-2xs"
                >
                  <Heart className="h-4 w-4 text-pomy-blue fill-pomy-blue" />
                  <span className="text-[10px] font-bold text-charcoal">Montessori Certified</span>
                </motion.div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MILESTONES BY AGE GROUP */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl font-display font-bold text-charcoal tracking-tight">
              Curated developmental milestones
            </h2>
            <p className="text-xs sm:text-sm text-slate-grey mt-2">
              Select your child&rsquo;s age range to shop materials targeting relevant developmental stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                age: "0-2 Years",
                title: "Sensory & Coordination",
                desc: "Soft cotton rattles, linen rompers, and solid wood block shapes to practice grip-power and coordination.",
                color: "bg-pomy-blue-light border-pomy-blue/20",
                badgeColor: "bg-pomy-blue text-white",
                accent: "#A4C3D2",
                param: "0-2"
              },
              {
                age: "3-5 Years",
                title: "Creative Exploration",
                desc: "Lacing board blocks, canvas backpacks, weather clocks, and storybooks to structure language and spatial planning.",
                color: "bg-pomy-coral-light border-pomy-coral/20",
                badgeColor: "bg-pomy-coral text-white",
                accent: "#F28482",
                param: "3-5"
              },
              {
                age: "6-8 Years",
                title: "Logical Reasonings",
                desc: "Complex layered puzzles, wooden astronomy blocks, and educational printouts to build early math and space relationships.",
                color: "bg-pomy-sage-light border-pomy-sage/20",
                badgeColor: "bg-pomy-sage text-white",
                accent: "#81B29A",
                param: "6-8"
              }
            ].map((card, i) => (
              <div
                key={i}
                onClick={() => router.push(`/shop?ageGroup=${card.param}`)}
                className={`p-8 rounded-3xl border flex flex-col justify-between cursor-pointer group shadow-2xs hover:shadow-md smooth-transition ${card.color}`}
              >
                <div>
                  <span className={`px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${card.badgeColor}`}>
                    {card.age}
                  </span>
                  <h3 className="text-lg font-bold text-charcoal mt-6 group-hover:text-slate-grey smooth-transition">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-grey mt-2.5 leading-relaxed">{card.desc}</p>
                </div>
                <div className="mt-8 flex items-center text-xs font-bold text-charcoal group-hover:translate-x-1.5 smooth-transition">
                  <span>Shop Milestone</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BEST SELLERS SHELF */}
      <section className="py-16 sm:py-24 bg-cream border-y border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 sm:mb-16 text-center sm:text-left">
            <div>
              <h2 className="text-3xl font-display font-bold text-charcoal tracking-tight">Top Sellers this Month</h2>
              <p className="text-xs sm:text-sm text-slate-grey mt-1">Handcrafted favorites designed in Copenhagen.</p>
            </div>
            <Link
              href="/shop"
              className="mt-4 sm:mt-0 flex items-center space-x-1 text-xs font-bold text-pomy-sage hover:text-pomy-sage/80 smooth-transition"
            >
              <span>View Full Playroom</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestsellerProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDUCATIONAL PHILOSOPHY GRID */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left intro text */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold text-pomy-coral uppercase tracking-widest bg-pomy-coral-light px-3.5 py-1.5 rounded-full">
                Montessori Alignment
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal tracking-tight">
                Designed to let children teach themselves.
              </h2>
              <p className="text-sm text-slate-grey leading-relaxed">
                Montessori toys are structured to offer a singular learning challenge at a time, allowing children to reach focus flows without adult interruptions.
              </p>
              
              <div className="flex flex-col space-y-3 pt-3">
                {philosophies.map((ph, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhilosophy(idx)}
                    className={`text-left p-4 rounded-2xl border transition-all text-xs font-semibold flex justify-between items-center ${
                      activePhilosophy === idx
                        ? "bg-cream border-sand text-charcoal shadow-2xs font-bold"
                        : "bg-white border-transparent text-slate-grey hover:bg-cream/40"
                    }`}
                  >
                    <span>0{idx + 1}. {ph.title}</span>
                    <ChevronRight className={`h-4 w-4 transition-transform ${activePhilosophy === idx ? "rotate-90" : ""}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Interactive Card */}
            <div className="lg:col-span-7 h-80 flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhilosophy}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className={`w-full p-8 sm:p-10 rounded-[32px] border border-sand shadow-xs h-full flex flex-col justify-center ${philosophies[activePhilosophy].color}`}
                >
                  <h3 className={`text-xl font-display font-bold ${philosophies[activePhilosophy].accent}`}>
                    {philosophies[activePhilosophy].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-grey mt-4 leading-relaxed whitespace-pre-line">
                    {philosophies[activePhilosophy].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TIMELINE */}
      <section className="py-16 sm:py-24 bg-cream border-t border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold text-pomy-blue uppercase tracking-widest bg-pomy-blue-light px-3.5 py-1.5 rounded-full">
              Milestone Tracks
            </span>
            <h2 className="text-3xl font-display font-bold text-charcoal mt-3 tracking-tight">
              Early Development Timeline
            </h2>
            <p className="text-xs sm:text-sm text-slate-grey mt-2">
              From initial textures to astronomy logic. Trace how children grow.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Center line decoration */}
            <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-sand" />

            <div className="space-y-12">
              {[
                {
                  age: "12 Months",
                  title: "Palmar Grasp & Building Blocks",
                  desc: "Children learn to release objects intentionally, discovering spatial boundaries. Our hand-sanded blocks are size-safe for teething baby checks.",
                  color: "bg-pomy-blue"
                },
                {
                  age: "24 Months",
                  title: "Symbolic Play & Bedtime Books",
                  desc: "Recognizing watercolor paintings of animals builds spatial associations. Hardcover linen books promote soothing tactile bedtime stories.",
                  color: "bg-pomy-coral"
                },
                {
                  age: "4 Years",
                  title: "Sequencing & Weather Clocks",
                  desc: "Sliding parameters to record temperature teaches chronology and weather associations. Practice fine-finger muscles with coordinate needles.",
                  color: "bg-pomy-sage"
                },
                {
                  age: "6 Years",
                  title: "Scale Relations & Orbital Puzzles",
                  desc: "Nesting solar system planetary pegs teaches nested hierarchies and planetary sizes, transforming abstract space coordinates into active objects.",
                  color: "bg-pomy-yellow"
                }
              ].map((item, idx) => (
                <div key={idx} className="relative flex flex-col sm:flex-row items-start sm:justify-between group">
                  {/* Timeline dot */}
                  <div className={`absolute left-4 sm:left-1/2 transform -translate-x-1/2 top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-sm z-10 ${item.color}`} />
                  
                  {/* Left layout item */}
                  <div className="pl-12 sm:pl-0 sm:w-[45%] text-left sm:text-right">
                    <span className="text-xs font-extrabold text-slate-grey uppercase tracking-widest">{item.age}</span>
                    <h4 className="text-sm font-bold text-charcoal mt-1">{item.title}</h4>
                  </div>

                  {/* Spacer */}
                  <div className="hidden sm:block w-[10%]" />

                  {/* Right layout item */}
                  <div className="pl-12 sm:pl-0 sm:w-[45%] text-left mt-1.5 sm:mt-0">
                    <p className="text-xs text-slate-grey leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATISTICS COUNTERS AND TRUST BADGES */}
      <section className="py-16 bg-white border-y border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="p-6">
              <span className="text-4xl sm:text-5xl font-display font-extrabold text-pomy-sage">
                {stats.families.toLocaleString()}+
              </span>
              <h4 className="text-sm font-semibold text-charcoal mt-3">Families Guided</h4>
              <p className="text-xs text-slate-grey mt-1">Screen-free development routines established.</p>
            </div>

            <div className="p-6">
              <span className="text-4xl sm:text-5xl font-display font-extrabold text-pomy-coral">
                {stats.eco}%
              </span>
              <h4 className="text-sm font-semibold text-charcoal mt-3">Carbon Neutral Delivery</h4>
              <p className="text-xs text-slate-grey mt-1">100% biodegradable custom card packings.</p>
            </div>

            <div className="p-6">
              <span className="text-4xl sm:text-5xl font-display font-extrabold text-pomy-blue">
                {stats.products}+
              </span>
              <h4 className="text-sm font-semibold text-charcoal mt-3">Handcrafted Designs</h4>
              <p className="text-xs text-slate-grey mt-1">Designed by Montessori specialists.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. REVIEWS/TESTIMONIALS SLIDER */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl font-display font-bold text-charcoal tracking-tight">Loved by Parents</h2>
            <p className="text-xs sm:text-sm text-slate-grey mt-1">Verified reviews from families shaping slow play.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "The stackings blocks are pieces of art! They look beautiful on the shelf, and the texture is perfect for small hands. No plastic is so comforting.",
                author: "Charlotte H. • Copenhagen",
                role: "Parent of 18m toddler"
              },
              {
                quote: "The weather station is part of our morning ritual now. Our 4 year old looks out the window, updates the pegs, and has learned seasons already.",
                author: "Marc L. • Berlin",
                role: "Parent of 4y explorer"
              },
              {
                quote: "We bought the astronomy nested puzzle and my 6 year old loves naming the planets. Exceptional quality, the layers feel extremely premium.",
                author: "Juliette V. • Paris",
                role: "Parent of 6y discoverer"
              }
            ].map((rev, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-sand shadow-3xs flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex text-pomy-yellow text-sm">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-grey italic leading-relaxed font-sans">&ldquo;{rev.quote}&rdquo;</p>
                </div>
                <div className="mt-6 pt-4 border-t border-cream">
                  <p className="text-xs font-bold text-charcoal">{rev.author}</p>
                  <p className="text-[10px] text-slate-grey/80 mt-0.5">{rev.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED BLOG JOURNAL PREVIEW */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 sm:mb-16 text-center sm:text-left">
            <div>
              <h2 className="text-3xl font-display font-bold text-charcoal tracking-tight">The Parenting Journal</h2>
              <p className="text-xs sm:text-sm text-slate-grey mt-1">Guides, learning printable activities, and slow play ideas.</p>
            </div>
            <Link
              href="/blog"
              className="mt-4 sm:mt-0 flex items-center space-x-1 text-xs font-bold text-pomy-sage hover:text-pomy-sage/80 smooth-transition"
            >
              <span>Browse All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockBlogPosts.map((post) => (
              <div key={post.id} className="group cursor-pointer" onClick={() => router.push(`/blog/${post.slug}`)}>
                <div className="aspect-video w-full rounded-[24px] bg-cream overflow-hidden border border-sand shadow-3xs">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <div className="flex items-center space-x-3 text-[10px] text-slate-grey/85 uppercase tracking-widest font-bold">
                    <span>{post.category}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-charcoal group-hover:text-pomy-sage smooth-transition">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-grey line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM GALLERY MOCK */}
      <section className="py-16 bg-cream border-t border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold text-slate-grey uppercase tracking-widest">Share Your slow play journey</p>
            <h3 className="text-xl font-display font-bold text-charcoal mt-1.5 hover:underline cursor-pointer">
              @PomyKidsFamily
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1607457561901-e6ec3a6516cf?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400"
            ].map((img, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-sand bg-white shadow-3xs group relative">
                <img src={img} alt="Instagram play photo" className="w-full h-full object-cover group-hover:scale-102 transition-transform" />
                <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 smooth-transition flex items-center justify-center">
                  <span className="text-xs text-white font-semibold">View Post</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}
