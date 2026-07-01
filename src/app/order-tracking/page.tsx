"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { CheckCircle2, Circle, Truck, Package, Clock, ShieldCheck, MapPin } from "lucide-react";
import { motion } from "framer-motion";

function OrderTrackingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useApp();

  const trackingNumber = searchParams.get("trackingNumber") || "TRK-981249A";

  // Check if we can find matching order in history, otherwise use mock default
  const matchedOrder = user?.orders.find((o) => o.trackingNumber === trackingNumber) || {
    id: "POMY-9481",
    date: "May 10, 2026",
    status: trackingNumber === "TRK-981249A" ? "Delivered" : "Processing",
    subtotal: 39,
    total: 44,
    shipping: 5,
    discount: 0,
    trackingNumber,
    address: {
      fullName: "Sophie Bennett",
      street: "Bredgade 24, Flat 3B",
      city: "Copenhagen",
      postalCode: "1260",
      country: "Denmark"
    },
    items: []
  };

  // Determine stage index
  let activeStage = 1; // 1: ordered, 2: packaging, 3: transit, 4: delivered
  if (matchedOrder.status === "Processing") activeStage = 1;
  else if (matchedOrder.status === "Dispatched") activeStage = 2;
  else if (matchedOrder.status === "Out for Delivery") activeStage = 3;
  else if (matchedOrder.status === "Delivered") activeStage = 4;

  const stages = [
    { num: 1, label: "Order Received", desc: "Your elements are being verified in our Copenhagen workshop.", icon: Clock },
    { num: 2, label: "Dispatched", desc: "Shipped out with our carbon-neutral delivery service.", icon: Package },
    { num: 3, label: "In Transit", desc: "Out for final delivery with your local courier service.", icon: Truck },
    { num: 4, label: "Delivered", desc: "Safely received. Open the box to start their slow play!", icon: CheckCircle2 }
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:py-24">
      
      {/* Title */}
      <div className="text-center max-w-md mx-auto mb-12">
        <span className="text-xs font-bold text-pomy-blue uppercase tracking-widest bg-pomy-blue-light px-3.5 py-1.5 rounded-full">
          Slow Journey Tracking
        </span>
        <h1 className="text-3xl font-display font-bold text-charcoal mt-4 tracking-tight">
          Track Your Package
        </h1>
        <p className="text-xs text-slate-grey mt-2">
          Tracking Code: <span className="font-mono font-bold text-charcoal">{trackingNumber}</span>
        </p>
      </div>

      {/* Main card tracking */}
      <div className="bg-white p-6 sm:p-10 rounded-[32px] border border-sand shadow-2xs space-y-10">
        
        {/* Status header summary */}
        <div className="flex justify-between items-center pb-6 border-b border-cream">
          <div>
            <p className="text-[10px] font-bold text-slate-grey uppercase tracking-wider">Current Status</p>
            <h3 className="text-lg font-bold text-pomy-sage mt-1">
              {matchedOrder.status === "Processing" && "📦 We are packaging your elements"}
              {matchedOrder.status === "Dispatched" && "🚚 Sent from Copenhagen"}
              {matchedOrder.status === "Out for Delivery" && "⚡ Delivery Courier in transit"}
              {matchedOrder.status === "Delivered" && "✨ Arrived Safely!"}
            </h3>
          </div>
          <span className="text-xs font-semibold bg-cream px-3 py-1.5 rounded-xl text-charcoal">
            Est: 2-3 Days
          </span>
        </div>

        {/* Visual vertical tracking timeline */}
        <div className="relative pl-8 sm:pl-0 sm:max-w-xl sm:mx-auto">
          {/* Connector Line */}
          <div className="absolute left-3.5 sm:left-4 top-2.5 bottom-2.5 w-[2px] bg-sand" />
          
          {/* Progress Connector Line overlay */}
          <div
            className="absolute left-3.5 sm:left-4 top-2.5 w-[2px] bg-pomy-sage transition-all duration-1000"
            style={{ height: `${((activeStage - 1) / (stages.length - 1)) * 96}%` }}
          />

          <div className="space-y-8">
            {stages.map((st) => {
              const isPast = st.num < activeStage;
              const isActive = st.num === activeStage;
              const isFuture = st.num > activeStage;

              const Icon = st.icon;

              return (
                <div key={st.num} className="relative flex flex-col sm:flex-row items-start sm:space-x-8">
                  {/* Timeline icon dot */}
                  <span className={`absolute left-[-26px] sm:left-0 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 smooth-transition ${
                    isPast || isActive ? "bg-pomy-sage text-white" : "bg-white border border-sand text-slate-grey/40"
                  }`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="pl-6 sm:pl-10 space-y-1">
                    <h4 className={`text-sm font-bold ${
                      isActive ? "text-pomy-sage" : isFuture ? "text-slate-grey/40" : "text-charcoal"
                    }`}>
                      {st.label}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      isFuture ? "text-slate-grey/30" : "text-slate-grey"
                    }`}>
                      {st.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Details row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-cream text-xs leading-relaxed">
          <div className="p-4 bg-cream rounded-2xl border border-sand space-y-2">
            <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px] flex items-center">
              <MapPin className="h-4 w-4 mr-1 text-pomy-blue" />
              Delivery Address:
            </h4>
            <p className="font-medium text-slate-grey">
              {matchedOrder.address.fullName}<br />
              {matchedOrder.address.street}<br />
              {matchedOrder.address.city}, {matchedOrder.address.postalCode}<br />
              {matchedOrder.address.country}
            </p>
          </div>

          <div className="p-4 bg-cream rounded-2xl border border-sand space-y-2">
            <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px] flex items-center">
              <ShieldCheck className="h-4 w-4 mr-1 text-pomy-sage" />
              Eco Shipping Carrier:
            </h4>
            <p className="font-medium text-slate-grey">
              Carbon Neutral Logistics Service Co.<br />
              Transit type: Standard trackable parcel post<br />
              Courier reference: <span className="font-mono">{matchedOrder.trackingNumber}</span>
            </p>
          </div>
        </div>

        {/* Link back */}
        <div className="text-center pt-4">
          <button
            onClick={() => router.push("/shop")}
            className="px-6 py-3.5 bg-cream hover:bg-white border border-sand hover:border-slate-grey text-charcoal font-bold rounded-xl text-xs smooth-transition"
          >
            Return to Playroom
          </button>
        </div>

      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-4 border-pomy-sage border-t-transparent animate-spin" />
      </div>
    }>
      <OrderTrackingContent />
    </Suspense>
  );
}
