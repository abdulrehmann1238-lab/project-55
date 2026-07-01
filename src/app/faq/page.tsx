"use client";

import React, { useState } from "react";
import { mockFAQData } from "@/data/mockData";
import { HelpCircle, ChevronDown, Search, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First panel open by default

  const filteredFAQs = mockFAQData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      
      {/* Header */}
      <div className="text-center max-w-md mx-auto mb-10">
        <span className="text-xs font-bold text-pomy-sage uppercase tracking-widest bg-pomy-sage-light px-3.5 py-1.5 rounded-full">
          Help Desk
        </span>
        <h1 className="text-3xl font-display font-bold text-charcoal mt-4 tracking-tight">
          Frequently Answered Inquiries
        </h1>
      </div>

      {/* Live Search input */}
      <div className="relative mb-8 bg-white border border-sand rounded-2xl shadow-3xs p-1 flex items-center pr-3">
        <Search className="h-5 w-5 text-slate-grey/60 ml-3 mr-2" />
        <input
          type="text"
          placeholder="Search safety standards, return labels, coordinates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 text-xs py-3.5 px-2 bg-transparent text-charcoal focus:outline-none focus:ring-0"
        />
      </div>

      {/* Accordions */}
      <div className="bg-white rounded-3xl border border-sand p-6 sm:p-8 shadow-2xs space-y-3">
        {filteredFAQs.length === 0 ? (
          <p className="text-xs text-slate-grey text-center py-6">No matching FAQs found. Try searching for different keywords.</p>
        ) : (
          filteredFAQs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-b border-cream pb-3 last:border-b-0 last:pb-0">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center py-3 text-left text-xs sm:text-sm font-bold text-charcoal hover:text-pomy-sage transition-colors"
                >
                  <span className="pr-6">{faq.question}</span>
                  <ChevronDown className={`h-4.5 w-4.5 text-slate-grey transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="pt-2 text-xs text-slate-grey leading-relaxed whitespace-pre-line animate-fade-in pr-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* CTA Box support */}
      <div className="bg-pomy-blue-light/50 border border-pomy-blue/20 rounded-3xl p-6 sm:p-8 mt-10 text-center space-y-4">
        <h3 className="text-base font-display font-bold text-charcoal">Have a specific developmental question?</h3>
        <p className="text-xs text-slate-grey leading-relaxed max-w-md mx-auto">
          Our parent helper desk coordinates directly with pediatric therapists to answer material safety or play questions.
        </p>
        <Link
          href="/contact"
          className="px-6 py-2.5 bg-pomy-blue hover:bg-pomy-blue/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 w-fit mx-auto smooth-transition"
        >
          <span>Contact Parent Support</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

    </div>
  );
}
