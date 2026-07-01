"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { CreditCard, Truck, ClipboardList, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, couponApplied, giftWrapping, clearCart, addOrder } = useApp();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  // Form states
  const [shippingForm, setShippingForm] = useState({
    fullName: "Sophie Bennett",
    street: "Bredgade 24, Flat 3B",
    city: "Copenhagen",
    postalCode: "1260",
    country: "Denmark",
    phone: "+45 20 12 34 56"
  });

  const [cardForm, setCardForm] = useState({
    cardNumber: "4000 1234 5678 9010",
    cardName: "Sophie Bennett",
    expiry: "09/28",
    cvc: "123"
  });

  // Calculate totals
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = couponApplied ? subtotal * 0.1 : 0;
  const shippingCost = subtotal >= 75 ? 0 : 5;
  const giftWrappingCost = giftWrapping ? 5 : 0;
  const total = subtotal - discountAmount + shippingCost + giftWrappingCost;

  // Protect page (if cart is empty and we aren't in success redirect window)
  useEffect(() => {
    if (cart.length === 0) {
      // Just check if we already placed order, but generally send to shop
      const timer = setTimeout(() => {
        if (cart.length === 0) {
          router.push("/shop");
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [cart, router]);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = () => {
    // Generate active order in context
    const finalOrder = addOrder({
      items: cart,
      subtotal,
      total,
      discount: discountAmount,
      shipping: shippingCost,
      giftWrapping,
      address: {
        fullName: shippingForm.fullName,
        street: shippingForm.street,
        city: shippingForm.city,
        postalCode: shippingForm.postalCode,
        country: shippingForm.country,
      }
    });

    // Clear cart in state
    clearCart();
    
    // Redirect to success page
    router.push("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-8 h-8 rounded-full border-4 border-pomy-sage border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Checkout Stages Tracker */}
      <div className="flex justify-center items-center space-x-4 mb-10 max-w-lg mx-auto">
        {[
          { num: 1, label: "Shipping", icon: Truck },
          { num: 2, label: "Payment", icon: CreditCard },
          { num: 3, label: "Review", icon: ClipboardList }
        ].map((s) => (
          <React.Fragment key={s.num}>
            <div className="flex items-center space-x-1.5">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= s.num ? "bg-pomy-sage text-white shadow-2xs" : "bg-white border border-sand text-slate-grey"
              }`}>
                {step > s.num ? <CheckCircle2 className="h-4.5 w-4.5" /> : s.num}
              </span>
              <span className={`text-xs font-semibold ${step >= s.num ? "text-charcoal" : "text-slate-grey/60"}`}>
                {s.label}
              </span>
            </div>
            {s.num < 3 && <div className={`w-12 h-[2px] transition-colors ${step > s.num ? "bg-pomy-sage" : "bg-sand"}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Multi-step checkout details */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Shipping Address Form */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6"
              >
                <div className="flex items-center space-x-2 pb-4 border-b border-cream">
                  <Truck className="h-5 w-5 text-pomy-sage" />
                  <h2 className="text-base font-bold text-charcoal uppercase tracking-wider">Shipping Address</h2>
                </div>

                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.fullName}
                      onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                      className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.street}
                      onChange={(e) => setShippingForm({ ...shippingForm, street: e.target.value })}
                      className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.postalCode}
                        onChange={(e) => setShippingForm({ ...shippingForm, postalCode: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Country</label>
                      <input
                        type="text"
                        required
                        value={shippingForm.country}
                        onChange={(e) => setShippingForm({ ...shippingForm, country: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 smooth-transition"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </motion.div>
            )}

            {/* Step 2: Payment Gateway Card Details */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6"
              >
                <div className="flex items-center space-x-2 pb-4 border-b border-cream">
                  <CreditCard className="h-5 w-5 text-pomy-coral" />
                  <h2 className="text-base font-bold text-charcoal uppercase tracking-wider">Payment Simulation</h2>
                </div>

                <div className="bg-pomy-coral-light/50 p-4 rounded-xl border border-pomy-coral/20 text-xs text-pomy-coral font-medium leading-relaxed">
                  🔒 This is a secure interactive demo sandbox. Please use mock card details below. Do not enter actual card coordinates.
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      required
                      value={cardForm.cardName}
                      onChange={(e) => setCardForm({ ...cardForm, cardName: e.target.value })}
                      className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Card Number</label>
                    <input
                      type="text"
                      required
                      value={cardForm.cardNumber}
                      onChange={(e) => setCardForm({ ...cardForm, cardNumber: e.target.value })}
                      className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Expiration Date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        value={cardForm.expiry}
                        onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">CVC Code</label>
                      <input
                        type="text"
                        required
                        value={cardForm.cvc}
                        onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                        className="w-full text-xs p-3.5 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-3.5 rounded-xl border border-sand bg-white hover:bg-cream text-charcoal text-xs font-bold smooth-transition"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-1.5 smooth-transition"
                    >
                      <span>Review Order Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Complete Review of details */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6"
              >
                <div className="flex items-center space-x-2 pb-4 border-b border-cream">
                  <ClipboardList className="h-5 w-5 text-pomy-blue" />
                  <h2 className="text-base font-bold text-charcoal uppercase tracking-wider">Final Verification</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                  <div className="p-4 bg-cream rounded-2xl border border-sand space-y-2">
                    <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Deliver to:</h4>
                    <p className="font-medium text-slate-grey">
                      {shippingForm.fullName}<br />
                      {shippingForm.street}<br />
                      {shippingForm.city}, {shippingForm.postalCode}<br />
                      {shippingForm.country}
                    </p>
                    <button
                      onClick={() => setStep(1)}
                      className="text-pomy-sage font-bold hover:underline mt-1 block"
                    >
                      Edit shipping
                    </button>
                  </div>

                  <div className="p-4 bg-cream rounded-2xl border border-sand space-y-2">
                    <h4 className="font-bold text-charcoal uppercase tracking-wider text-[10px]">Payment Method:</h4>
                    <p className="font-medium text-slate-grey flex items-center">
                      <CreditCard className="h-4 w-4 mr-1.5 text-pomy-coral shrink-0" />
                      Mock Visa •••• {cardForm.cardNumber.slice(-4)}
                    </p>
                    <button
                      onClick={() => setStep(2)}
                      className="text-pomy-sage font-bold hover:underline mt-1 block"
                    >
                      Edit payment
                    </button>
                  </div>
                </div>

                {/* Privacy Guarantee */}
                <div className="flex items-start space-x-3 bg-pomy-blue-light/50 p-4 rounded-2xl border border-pomy-blue/20">
                  <ShieldCheck className="h-5 w-5 text-pomy-blue shrink-0 mt-0.5" />
                  <p className="text-[11px] text-slate-grey leading-relaxed">
                    By clicking &ldquo;Place Order&rdquo;, you initiate a simulated checkout flow. Standard rewards point structures will populate your dashboard immediately. No real charge occurs.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-4 rounded-xl border border-sand bg-white hover:bg-cream text-charcoal text-xs font-bold smooth-transition"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="flex-1 py-4 bg-pomy-sage hover:bg-pomy-sage/95 text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg flex items-center justify-center space-x-2 smooth-transition"
                  >
                    <span>Place Mock Order</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Checkout Summary pane */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-sand shadow-2xs space-y-6">
          <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase pb-3 border-b border-cream">
            Order Items
          </h3>

          <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center space-x-3 text-xs">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded-lg bg-sand border border-cream"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-charcoal truncate">{item.product.name}</h4>
                  <p className="text-[10px] text-slate-grey mt-0.5">
                    Qty: {item.quantity} 
                    {item.selectedColor && ` • ${item.selectedColor}`}
                    {item.selectedSize && ` • ${item.selectedSize}`}
                  </p>
                </div>
                <span className="font-bold text-charcoal shrink-0">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-cream pt-4 space-y-2 text-xs text-slate-grey">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-charcoal font-medium">${subtotal.toFixed(2)}</span>
            </div>
            {couponApplied && (
              <div className="flex justify-between text-pomy-sage">
                <span>Coupon Applied (-10%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            {giftWrapping && (
              <div className="flex justify-between">
                <span>Gift Wrapping</span>
                <span className="text-charcoal font-medium">${giftWrappingCost.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-charcoal font-medium">
                {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold text-charcoal pt-3 border-t border-sand">
              <span>Order Total (USD)</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
