"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ShieldCheck, Truck, RotateCcw, Scale, Accessibility, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function LegalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialTab = searchParams.get("tab") || "privacy";
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(searchParams.get("tab") || "privacy");
  }, [searchParams]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    router.push(`/legal?tab=${tab}`);
  };

  const tabs = [
    { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
    { id: "shipping", label: "Shipping Policy", icon: Truck },
    { id: "returns", label: "Returns & Exchanges", icon: RotateCcw },
    { id: "terms", label: "Terms of Service", icon: Scale },
    { id: "accessibility", label: "Accessibility statement", icon: Accessibility }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Sidebar Selection tabs */}
        <aside className="lg:col-span-4 bg-white p-6 rounded-3xl border border-sand shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-charcoal uppercase tracking-wider px-3.5 pb-2 border-b border-cream">
            Legal Directory
          </h2>
          <div className="flex flex-col space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex justify-between items-center py-2.5 px-3.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-pomy-sage text-white font-bold shadow-sm"
                      : "text-slate-grey hover:bg-cream hover:text-charcoal"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="h-4.5 w-4.5" />
                    <span>{tab.label}</span>
                  </div>
                  <ChevronRight className={`h-4 w-4 opacity-50 transition-transform ${isActive ? "rotate-90" : ""}`} />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Column: Legibility text reader */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-[32px] border border-sand shadow-2xs min-h-[50vh]">
          <AnimatePresence mode="wait">
            
            {activeTab === "privacy" && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-xs sm:text-sm text-slate-grey leading-relaxed"
              >
                <h2 className="text-xl font-display font-bold text-charcoal border-b border-cream pb-3">Privacy Policy</h2>
                <p className="font-bold text-charcoal">Last Updated: July 2026</p>
                <p>
                  Pomy values and respects your family's privacy. We collect personal coordinates (name, address, email) solely for fulfilling orders, managing points, and sending developmental play printables.
                </p>
                <h3 className="text-sm font-bold text-charcoal mt-6 uppercase tracking-wide">Data Storage</h3>
                <p>
                  Information logs are held inside secure cloud repositories conforming with GDPR guidelines. We do not sell coordinates lists to third parties. Custom analytics are checked only to improve platform layout and service.
                </p>
              </motion.div>
            )}

            {activeTab === "shipping" && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-xs sm:text-sm text-slate-grey leading-relaxed"
              >
                <h2 className="text-xl font-display font-bold text-charcoal border-b border-cream pb-3">Shipping Policy</h2>
                <p className="font-bold text-charcoal">Fulfillment Locations</p>
                <p>
                  All handcrafted toys and textiles are dispatched directly from our workshop in Copenhagen, Denmark. Invoices are generated automatically in local currencies.
                </p>
                <h3 className="text-sm font-bold text-charcoal mt-6 uppercase tracking-wide">Rates & Speeds</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><b>Standard Western Europe:</b> 2-4 business days. Free for orders over $75, otherwise $5 flat fee.</li>
                  <li><b>International / North America:</b> 4-7 business days. Tracked courier post.</li>
                  <li><b>Custom printables downloads:</b> Instant PDF downloads available under resource hubs.</li>
                </ul>
              </motion.div>
            )}

            {activeTab === "returns" && (
              <motion.div
                key="returns"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-xs sm:text-sm text-slate-grey leading-relaxed"
              >
                <h2 className="text-xl font-display font-bold text-charcoal border-b border-cream pb-3">Returns & Refunds</h2>
                <p className="font-bold text-charcoal">30-Day Slow Play Trial</p>
                <p>
                  If you or your child are not fully connected with our elements, return them in their original packaging within 30 days of receipt for a complete refund.
                </p>
                <h3 className="text-sm font-bold text-charcoal mt-6 uppercase tracking-wide">Return Process</h3>
                <p>
                  Submit a ticket inside your My Account panel to download a free prepaid postage label. Pack the items securely and drop off at your local post terminal. Refund is processed within 5 days of workshop receipt.
                </p>
              </motion.div>
            )}

            {activeTab === "terms" && (
              <motion.div
                key="terms"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-xs sm:text-sm text-slate-grey leading-relaxed"
              >
                <h2 className="text-xl font-display font-bold text-charcoal border-b border-cream pb-3">Terms of Service</h2>
                <p className="font-bold text-charcoal">Interactive Demo Purpose</p>
                <p>
                  PomyShop.com is a high-end interactive mock interface. Elements shown are mock products. Fulfilling checkout processes adds data strictly to simulated database states. No real bank accounts are charged.
                </p>
                <h3 className="text-sm font-bold text-charcoal mt-6 uppercase tracking-wide">Intellectual Property</h3>
                <p>
                  Artwork illustrations, paper airplane paths, and logo designs are protected brand property. Printable activities are free to download for home or classroom settings only. Commercial reproduction is forbidden.
                </p>
              </motion.div>
            )}

            {activeTab === "accessibility" && (
              <motion.div
                key="accessibility"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-xs sm:text-sm text-slate-grey leading-relaxed"
              >
                <h2 className="text-xl font-display font-bold text-charcoal border-b border-cream pb-3">Accessibility Statement</h2>
                <p className="font-bold text-charcoal">Inclusivity Commitment</p>
                <p>
                  Pomy aims to provide web access conforming to WCAG 2.1 AA benchmarks. The interface is optimized for screen readers, keyboard-only tab tracks, and high visual color contrast ratios.
                </p>
                <h3 className="text-sm font-bold text-charcoal mt-6 uppercase tracking-wide">Interface Adjustments</h3>
                <p>
                  Our colors utilize high contrast cream / slate / charcoal elements, avoiding pure glowing neons that strain sightlines. Focus indicators are actively highlighted for comfortable keyboard navigation.
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default function LegalPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-4 border-pomy-sage border-t-transparent animate-spin" />
      </div>
    }>
      <LegalContent />
    </Suspense>
  );
}
