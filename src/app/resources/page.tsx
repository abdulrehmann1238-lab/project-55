"use client";

import React, { useState } from "react";
import { mockPrintableActivities } from "@/data/mockData";
import { Download, FileText, CheckCircle2, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ResourcesPage() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const handleDownload = (id: string, title: string) => {
    if (downloadedIds.includes(id) || downloadingId) return;

    setDownloadingId(id);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadedIds((prevList) => [...prevList, id]);
            setDownloadingId(null);
            alert(`🎉 "${title}" PDF workbook has been successfully generated & downloaded!`);
          }, 400);
          return 100;
        }
        return next;
      });
    }, 80);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs font-bold text-pomy-coral uppercase tracking-widest bg-pomy-coral-light px-3.5 py-1.5 rounded-full">
          slow play kit
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mt-4 tracking-tight">
          Parent Resources & Printables
        </h1>
        <p className="text-sm text-slate-grey mt-3 leading-relaxed">
          Screen-free parenting guides, toddler coloring workbooks, and memory pairing games designed by child development experts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Guides and PDF resources */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-lg font-display font-bold text-charcoal mb-4">Printable Toddler Activities</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mockPrintableActivities.map((act) => {
              const isDownloading = downloadingId === act.id;
              const isCompleted = downloadedIds.includes(act.id);
              
              return (
                <div
                  key={act.id}
                  className="bg-white rounded-3xl border border-sand shadow-2xs overflow-hidden flex flex-col justify-between group smooth-transition hover:shadow-md"
                >
                  <div className="aspect-video w-full bg-cream overflow-hidden border-b border-sand">
                    <img
                      src={act.thumbnail}
                      alt={act.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                  </div>
                  
                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] text-slate-grey/85 uppercase tracking-widest font-bold">
                        <span>Ages: {act.ageGroup}</span>
                        <span>•</span>
                        <span>{act.pages} Pages</span>
                      </div>
                      
                      <h3 className="text-sm font-bold text-charcoal">{act.title}</h3>
                      <p className="text-xs text-slate-grey leading-relaxed">{act.description}</p>
                    </div>

                    <div className="pt-4 border-t border-cream">
                      {isCompleted ? (
                        <div className="w-full py-2.5 bg-pomy-sage-light text-pomy-sage rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 border border-pomy-sage/25">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>PDF Downloaded</span>
                        </div>
                      ) : isDownloading ? (
                        <div className="w-full space-y-2">
                          <div className="flex justify-between items-center text-[10px] text-slate-grey font-medium">
                            <span>Generating layout...</span>
                            <span>{downloadProgress}%</span>
                          </div>
                          <div className="w-full h-2 bg-cream rounded-full overflow-hidden relative">
                            <div
                              className="h-full bg-pomy-sage rounded-full"
                              style={{ width: `${downloadProgress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleDownload(act.id, act.title)}
                          disabled={!!downloadingId}
                          className="w-full py-2.5 bg-cream hover:bg-pomy-sage border border-sand hover:border-pomy-sage text-charcoal hover:text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 smooth-transition shadow-3xs"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download Free PDF</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Featured parent guides and templates */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6">
          <div className="w-12 h-12 bg-pomy-blue-light text-pomy-blue rounded-2xl flex items-center justify-center">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-display font-bold text-charcoal">Montessori Study Guide</h3>
            <p className="text-xs text-slate-grey leading-relaxed mt-2">
              Our 48-page Parent Guidebook details Montessori playroom set up tips, cognitive milestones, and slow play suggestions.
            </p>
          </div>

          <div className="p-4 bg-cream rounded-2xl border border-sand space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-charcoal">
              <Sparkles className="h-4 w-4 text-pomy-yellow fill-pomy-yellow" />
              <span>Free with first purchase</span>
            </div>
            <p className="text-[10px] text-slate-grey leading-relaxed">
              Included automatically inside the <b>Pomy Starter Montessori Bundle</b> or digital PDF drawer of verified user accounts.
            </p>
          </div>

          <button
            onClick={() => handleDownload("guide-main", "Montessori Family Guidebook")}
            disabled={!!downloadingId}
            className="w-full py-3.5 bg-pomy-blue hover:bg-pomy-blue/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 smooth-transition"
          >
            <Download className="h-4 w-4" />
            <span>Download Preview PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
}
