"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", orderId: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim() && form.email.trim() && form.message.trim()) {
      setSubmitted(true);
      setForm({ name: "", email: "", orderId: "", message: "" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs font-bold text-pomy-coral uppercase tracking-widest bg-pomy-coral-light px-3.5 py-1.5 rounded-full">
          Get in Touch
        </span>
        <h1 className="text-4xl font-display font-bold text-charcoal mt-4 tracking-tight">
          We&rsquo;d Love to Hear From You
        </h1>
        <p className="text-sm text-slate-grey mt-3 leading-relaxed">
          Questions about material sourcing, bespoke order modifications, or partnerships? Message us below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Coordinates details */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-[32px] border border-sand shadow-2xs space-y-8">
          <div>
            <h3 className="text-base font-display font-bold text-charcoal">Copenhagen Office</h3>
            <p className="text-xs text-slate-grey mt-1">Our customer helper team coordinates operations out of Denmark.</p>
          </div>

          <div className="space-y-6 text-xs text-slate-grey">
            <div className="flex items-start space-x-3.5">
              <div className="p-2.5 bg-pomy-blue-light text-pomy-blue rounded-xl shrink-0">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Headquarters</h4>
                <p>Bredgade 24, Flat 3B</p>
                <p>1260 Copenhagen, Denmark</p>
              </div>
            </div>

            <div className="flex items-start space-x-3.5">
              <div className="p-2.5 bg-pomy-coral-light text-pomy-coral rounded-xl shrink-0">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Email Support</h4>
                <p className="hover:text-charcoal cursor-pointer">hello@pomyshop.com</p>
                <p className="hover:text-charcoal cursor-pointer">support@pomyshop.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-3.5">
              <div className="p-2.5 bg-pomy-sage-light text-pomy-sage rounded-xl shrink-0">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Call Support</h4>
                <p>+45 20 12 34 56</p>
                <p>Mon - Fri, 9:00 - 17:00 CET</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-[32px] border border-sand shadow-2xs">
          {submitted ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10 space-y-4"
            >
              <div className="w-14 h-14 bg-pomy-sage-light text-pomy-sage rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-display font-bold text-charcoal">Message Dispatched!</h3>
              <p className="text-xs text-slate-grey max-w-sm mx-auto leading-relaxed">
                Thank you! Your inquiry has been logged. Our Danish parenting advisors will respond within 24 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-cream hover:bg-white border border-sand hover:border-slate-grey rounded-xl text-xs font-bold text-charcoal smooth-transition"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Charlotte"
                    className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. charlotte@pomy.com"
                    className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Order Reference (Optional)</label>
                <input
                  type="text"
                  value={form.orderId}
                  onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                  placeholder="e.g. POMY-9481"
                  className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Your Message</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help your playroom?"
                  className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal h-32 resize-none font-medium"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 smooth-transition"
              >
                <Send className="h-4 w-4" />
                <span>Dispatch Message</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
