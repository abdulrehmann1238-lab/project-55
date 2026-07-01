"use client";

import React, { useState } from "react";
import { 
  TrendingUp, ShoppingBag, Users, Layers, CheckCircle2, 
  RefreshCw, CloudLightning, HardDrive, FileSpreadsheet, Settings 
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboardPage() {
  const [syncingId, setSyncingId] = useState<string | null>(null);
  
  // Connection states
  const [connections, setConnections] = useState({
    printify: { connected: true, products: 24, lastSync: "2 hours ago" },
    printful: { connected: false, products: 0, lastSync: "Never" },
    gelato: { connected: true, products: 12, lastSync: "1 hour ago" },
    lulu: { connected: false, products: 0, lastSync: "Never" }
  });

  const handleToggleConnect = (provider: keyof typeof connections) => {
    setConnections({
      ...connections,
      [provider]: {
        ...connections[provider],
        connected: !connections[provider].connected,
        products: !connections[provider].connected ? (provider === "printful" ? 18 : 6) : 0,
        lastSync: !connections[provider].connected ? "Just now" : "Never"
      }
    });
  };

  const handleSync = (provider: keyof typeof connections) => {
    setSyncingId(provider);
    setTimeout(() => {
      setSyncingId(null);
      setConnections((prev) => ({
        ...prev,
        [provider]: {
          ...prev[provider],
          lastSync: "Just now"
        }
      }));
      alert(`⚡ Successfully synchronized details with ${provider.toUpperCase()}!`);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-sand pb-8 mb-10 gap-4">
        <div>
          <span className="text-xs font-bold text-pomy-orange uppercase tracking-widest bg-pomy-yellow-light px-3.5 py-1.5 rounded-full">
            Developer Sandbox
          </span>
          <h1 className="text-3xl font-display font-bold text-charcoal mt-4 tracking-tight">
            Pomy Shop Administration
          </h1>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold bg-white p-2.5 rounded-xl border border-sand shadow-3xs text-slate-grey">
          <CloudLightning className="h-4 w-4 text-pomy-yellow fill-pomy-yellow" />
          <span>Local Simulation Ready</span>
        </div>
      </div>

      {/* 1. Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Revenue", val: "$24,850", trend: "+12.4% this wk", icon: TrendingUp, color: "text-pomy-sage" },
          { label: "Total Orders", val: "420", trend: "+8.2% this wk", icon: ShoppingBag, color: "text-pomy-blue" },
          { label: "Active Customers", val: "1,280", trend: "+14.1% this wk", icon: Users, color: "text-pomy-coral" },
          { label: "POD Synced Items", val: "36", trend: "Across 2 platforms", icon: Layers, color: "text-pomy-yellow" }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-5 sm:p-6 rounded-3xl border border-sand shadow-3xs space-y-2">
              <div className="flex justify-between items-center text-slate-grey">
                <span className="text-[10px] font-bold uppercase tracking-wider">{stat.label}</span>
                <Icon className={`h-4.5 w-4.5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-extrabold text-charcoal font-display">{stat.val}</p>
              <span className="text-[10px] text-slate-grey font-medium block">{stat.trend}</span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* 2. Main Column: Print On Demand Sync Panel */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-[32px] border border-sand shadow-2xs space-y-8">
          <div>
            <h2 className="text-lg font-display font-bold text-charcoal">POD Providers Connectivity</h2>
            <p className="text-xs text-slate-grey mt-1">
              Synchronize custom printings and storybooks files with direct print fulfillment networks.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                id: "printify" as const,
                name: "Printify Integration",
                desc: "Fulfilling custom organic linen overalls and canvas bags designs.",
                logoColor: "bg-pomy-sage-light text-pomy-sage"
              },
              {
                id: "printful" as const,
                name: "Printful Integration",
                desc: "Fulfilling cotton knit animal rattles and child-safe print labels.",
                logoColor: "bg-pomy-coral-light text-pomy-coral"
              },
              {
                id: "gelato" as const,
                name: "Gelato Fulfillment",
                desc: "Local carbon-neutral poster printings and custom wooden geometry trays.",
                logoColor: "bg-pomy-blue-light text-pomy-blue"
              },
              {
                id: "lulu" as const,
                name: "Lulu Direct Publisher",
                desc: "Self-publishing system generating hardcover bedtime watercolor storybooks.",
                logoColor: "bg-pomy-yellow-light text-pomy-yellow"
              }
            ].map((prov) => {
              const info = connections[prov.id];
              const isSyncing = syncingId === prov.id;

              return (
                <div
                  key={prov.id}
                  className="p-5 rounded-2xl border border-sand cream flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold ${prov.logoColor}`}>
                      {prov.name[0]}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-charcoal flex items-center">
                        <span>{prov.name}</span>
                        {info.connected ? (
                          <span className="ml-2.5 inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-pomy-sage-light text-pomy-sage">
                            CONNECTED
                          </span>
                        ) : (
                          <span className="ml-2.5 inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-cream text-slate-grey">
                            DISCONNECTED
                          </span>
                        )}
                      </h4>
                      <p className="text-[10px] text-slate-grey mt-0.5 leading-relaxed">{prov.desc}</p>
                      {info.connected && (
                        <div className="flex space-x-3 text-[9px] text-slate-grey/80 mt-1.5 font-medium">
                          <span>📦 {info.products} Synced Products</span>
                          <span>•</span>
                          <span>Last sync: {info.lastSync}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-cream md:justify-end">
                    {info.connected && (
                      <button
                        onClick={() => handleSync(prov.id)}
                        disabled={!!syncingId}
                        className="px-3.5 py-1.5 rounded-xl border border-sand bg-white hover:bg-cream text-[10px] font-bold text-charcoal flex items-center space-x-1 smooth-transition shadow-3xs"
                      >
                        <RefreshCw className={`h-3 w-3 ${isSyncing ? "animate-spin" : ""}`} />
                        <span>{isSyncing ? "Syncing..." : "Sync Details"}</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleToggleConnect(prov.id)}
                      className={`px-4 py-1.5 rounded-xl text-[10px] font-bold smooth-transition shadow-3xs ${
                        info.connected
                          ? "bg-cream hover:bg-pomy-coral-light border border-sand text-pomy-coral"
                          : "bg-pomy-sage hover:bg-pomy-sage/95 text-white"
                      }`}
                    >
                      {info.connected ? "Disconnect" : "Connect Setup"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Right Column: Sync Logs & Settings */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-[32px] border border-sand shadow-2xs space-y-6">
          <div className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-slate-grey" />
            <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase">System Logs</h3>
          </div>

          <div className="p-4 bg-cream rounded-2xl border border-sand space-y-3.5 text-[10px] leading-relaxed font-mono text-slate-grey">
            <div className="flex items-start">
              <span className="text-pomy-sage font-bold mr-1.5">[OK]</span>
              <p>POMY-9481 pushed to Printify production loop successfully.</p>
            </div>
            <div className="flex items-start">
              <span className="text-pomy-sage font-bold mr-1.5">[OK]</span>
              <p>Lulu Direct book file generation synchronized (POMY'S SKYBOUND).</p>
            </div>
            <div className="flex items-start">
              <span className="text-pomy-blue font-bold mr-1.5">[INFO]</span>
              <p>System cron scheduled: daily POD inventory sweep.</p>
            </div>
          </div>

          {/* Charts preview mock using CSS SVG */}
          <div className="border-t border-cream pt-6 space-y-4">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider">Sync Stability Rate</h4>
            <div className="h-28 w-full border border-sand rounded-2xl bg-cream p-3 flex items-end justify-between relative overflow-hidden">
              {/* Graphic line chart in CSS */}
              <div className="absolute inset-0 p-3 opacity-15 flex items-center justify-center">
                <span className="text-[10px] font-bold text-slate-grey font-mono">99.8% STABLE</span>
              </div>
              {[45, 60, 52, 78, 85, 92, 98].map((val, idx) => (
                <div
                  key={idx}
                  className="w-5 bg-pomy-sage rounded-t-sm transition-all duration-500"
                  style={{ height: `${val}%` }}
                  title={`Day ${idx + 1}: ${val}%`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
