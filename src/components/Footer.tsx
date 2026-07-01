"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, TreePine, HeartHandshake } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-white border-t border-sand pt-16 pb-12 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 1. Brand Trust Badges Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-sand text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-pomy-sage-light rounded-2xl text-pomy-sage">
              <TreePine className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Sustainable Wood Only</h4>
              <p className="text-xs text-slate-grey mt-1 max-w-[240px]">
                Every toy is hand-carved from European FSC-certified birch and maple wood.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-pomy-coral-light rounded-2xl text-pomy-coral">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Saliva-Safe Food Colors</h4>
              <p className="text-xs text-slate-grey mt-1 max-w-[240px]">
                Finished with water-based organic stains. 100% chewable and non-toxic.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-pomy-blue-light rounded-2xl text-pomy-blue">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Montessori Approved</h4>
              <p className="text-xs text-slate-grey mt-1 max-w-[240px]">
                Designed alongside pediatric psychologists to spark organic, open-ended curiosity.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Main Footer Links Area */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
          {/* Shop Column */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-4">
              Shop Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Toys", "Books", "Puzzles", "Backpacks", "Clothing", "Bundles"].map((cat) => (
                <li key={cat}>
                  <Link href={`/shop?category=${cat}`} className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-4">
              Explore & Play
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Free Printables
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Parenting Journal
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  FAQ Hub
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Column */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-4">
              Help Center
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/legal?tab=shipping" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/legal?tab=returns" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/legal?tab=accessibility" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Accessibility
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Our Mission
                </Link>
              </li>
              <li>
                <Link href="/legal?tab=privacy" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal?tab=terms" className="text-charcoal/80 hover:text-pomy-sage smooth-transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-charcoal/50 hover:text-pomy-orange font-semibold smooth-transition inline-flex items-center">
                  Admin Portal <span className="w-1.5 h-1.5 rounded-full bg-pomy-orange ml-1" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-4">
              Pomy Club
            </h3>
            <p className="text-xs text-slate-grey mb-4 leading-relaxed">
              Join our weekly letter. Get developmental play templates and 10% off your first purchase.
            </p>
            {subscribed ? (
              <div className="p-3 bg-pomy-sage-light text-pomy-sage rounded-xl text-xs font-medium border border-pomy-sage/20 animate-fade-in">
                ✨ Thank you! Use code <span className="font-bold underline">POMY10</span> for 10% off.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs py-3 px-4 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage focus:ring-0 text-charcoal pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-2.5 bg-pomy-sage text-white rounded-lg hover:bg-pomy-sage/90 smooth-transition flex items-center justify-center"
                  aria-label="Submit newsletter subscription"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 3. Copyright Row */}
        <div className="border-t border-sand pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-grey/70">
          <p>© {new Date().getFullYear()} PomyShop.com (Pomy). All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#instagram" className="hover:text-charcoal">Instagram</a>
            <a href="#pinterest" className="hover:text-charcoal">Pinterest</a>
            <a href="#youtube" className="hover:text-charcoal">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
