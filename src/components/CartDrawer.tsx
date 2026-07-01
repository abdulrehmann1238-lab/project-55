"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, Gift, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { mockProducts } from "../data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    couponApplied,
    applyCoupon,
    removeCoupon,
    giftWrapping,
    setGiftWrapping,
    giftMessage,
    setGiftMessage,
    addToCart,
  } = useApp();

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState(false);

  // Subtotal, shipping, discount calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Shipping: Free over $75, otherwise $5
  const shippingThreshold = 75;
  const isShippingFree = subtotal >= shippingThreshold;
  const shippingCost = subtotal === 0 ? 0 : isShippingFree ? 0 : 5;
  const neededForFreeShipping = shippingThreshold - subtotal;
  const progressPercent = Math.min((subtotal / shippingThreshold) * 100, 100);

  // Discount
  const discountRate = couponApplied ? 0.1 : 0; // 10% off
  const discountAmount = subtotal * discountRate;
  
  // Gift wrapping cost
  const giftWrappingCost = giftWrapping ? 5 : 0;
  
  // Total
  const total = subtotal - discountAmount + shippingCost + giftWrappingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(false);
    const success = applyCoupon(couponCode);
    if (success) {
      setCouponCode("");
    } else {
      setCouponError(true);
    }
  };

  // Cross-sell recommendation: recommend products that are not currently in the cart
  const crossSellProducts = mockProducts
    .filter((prod) => !cart.some((item) => item.product.id === prod.id))
    .slice(0, 2);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-xs"
          />

          {/* Drawer Wrapper */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-screen max-w-md bg-cream shadow-2xl flex flex-col h-full border-l border-sand"
            >
              {/* Header */}
              <div className="px-6 py-5 bg-white border-b border-sand flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="h-5 w-5 text-pomy-sage" />
                  <h2 className="text-lg font-display font-bold text-charcoal">Your Cart</h2>
                  <span className="text-xs px-2 py-0.5 bg-pomy-blue-light text-pomy-blue font-semibold rounded-full">
                    {cart.reduce((a, b) => a + b.quantity, 0)} items
                  </span>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 rounded-full text-slate-grey hover:bg-cream"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Container */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-white border border-sand rounded-full flex items-center justify-center text-slate-grey/40 shadow-xs">
                      <ShoppingBag className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-charcoal">Your cart is empty</h3>
                      <p className="text-xs text-slate-grey max-w-[200px] mt-1 mx-auto leading-relaxed">
                        Add some Montessori learning toys or books to start their adventure.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={() => setCartOpen(false)}
                      className="px-6 py-2.5 rounded-xl bg-pomy-sage hover:bg-pomy-sage/90 text-white text-xs font-semibold shadow-sm hover:shadow-md smooth-transition"
                    >
                      Browse Store
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Free Shipping Progression */}
                    <div className="bg-white p-4 rounded-2xl border border-sand shadow-xs">
                      <p className="text-xs text-charcoal font-medium">
                        {isShippingFree ? (
                          <span className="text-pomy-sage font-bold">✨ You qualified for FREE shipping!</span>
                        ) : (
                          <>
                            Add <span className="font-bold">${neededForFreeShipping.toFixed(2)}</span> more for free shipping.
                          </>
                        )}
                      </p>
                      <div className="mt-2.5 w-full h-[6px] bg-cream rounded-full overflow-hidden">
                        <div
                          className="h-full bg-pomy-sage rounded-full smooth-transition"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Cart Items List */}
                    <div className="space-y-4">
                      {cart.map((item, idx) => (
                        <div
                          key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`}
                          className="flex items-center space-x-4 bg-white p-3 rounded-2xl border border-sand shadow-2xs hover:shadow-xs smooth-transition"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-20 w-20 rounded-xl object-cover bg-sand border border-cream"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-charcoal truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-xs text-slate-grey mt-0.5">
                              {item.selectedColor && `Color: ${item.selectedColor}`}
                              {item.selectedColor && item.selectedSize && " • "}
                              {item.selectedSize && `Size: ${item.selectedSize}`}
                            </p>
                            <span className="text-sm font-bold text-charcoal block mt-1">
                              ${item.product.price}
                            </span>
                            
                            {/* Quantity Adjusters */}
                            <div className="flex items-center space-x-2.5 mt-2 bg-cream w-fit rounded-lg border border-sand px-1.5 py-0.5">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                                className="text-slate-grey hover:text-charcoal p-1"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-semibold w-4 text-center text-charcoal">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                                className="text-slate-grey hover:text-charcoal p-1"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                            className="p-2 text-slate-grey/60 hover:text-pomy-coral rounded-full hover:bg-cream transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Gift Wrapping Toggle */}
                    <div className="bg-white p-4 rounded-2xl border border-sand shadow-2xs space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={giftWrapping}
                          onChange={(e) => setGiftWrapping(e.target.checked)}
                          className="h-4.5 w-4.5 rounded border-sand text-pomy-sage focus:ring-pomy-sage bg-cream cursor-pointer"
                        />
                        <div className="flex items-center space-x-1.5 text-xs text-charcoal font-medium">
                          <Gift className="h-4 w-4 text-pomy-coral" />
                          <span>Add Luxury Gift Wrapping (+$5.00)</span>
                        </div>
                      </label>
                      {giftWrapping && (
                        <textarea
                          placeholder="Write a custom gift message..."
                          value={giftMessage}
                          onChange={(e) => setGiftMessage(e.target.value)}
                          className="w-full text-xs p-3 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal h-16 resize-none"
                        />
                      )}
                    </div>

                    {/* Cross-Sell Recommendations */}
                    {crossSellProducts.length > 0 && (
                      <div className="bg-white/50 p-4 rounded-2xl border border-sand/60">
                        <h4 className="text-xs font-bold text-charcoal tracking-wide uppercase mb-3">
                          Complete The Experience
                        </h4>
                        <div className="space-y-3">
                          {crossSellProducts.map((prod) => (
                            <div
                              key={prod.id}
                              className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-sand shadow-3xs"
                            >
                              <div className="flex items-center space-x-3 min-w-0">
                                <img
                                  src={prod.images[0]}
                                  alt={prod.name}
                                  className="h-10 w-10 rounded-lg object-cover bg-sand border border-cream"
                                />
                                <div className="min-w-0">
                                  <h5 className="text-xs font-semibold text-charcoal truncate">
                                    {prod.name}
                                  </h5>
                                  <p className="text-[10px] text-slate-grey">${prod.price}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => addToCart(prod, 1)}
                                className="px-3 py-1 bg-cream hover:bg-pomy-sage hover:text-white border border-sand hover:border-pomy-sage rounded-lg text-[10px] font-bold text-charcoal smooth-transition"
                              >
                                + Add
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Sticky Footer summary and Checkouts */}
              {cart.length > 0 && (
                <div className="bg-white border-t border-sand px-6 py-6 space-y-4">
                  {/* Coupon Area */}
                  {couponApplied ? (
                    <div className="flex justify-between items-center bg-pomy-sage-light/60 p-2 px-3 rounded-xl text-xs text-pomy-sage font-medium border border-pomy-sage/20">
                      <span>🎟️ Code <b>{couponApplied}</b> Applied (-10%)</span>
                      <button onClick={removeCoupon} className="text-pomy-coral hover:underline font-bold text-[10px]">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Promo Code (POMY10)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 text-xs py-2.5 px-3 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 bg-cream hover:bg-pomy-sage border border-sand hover:border-pomy-sage rounded-xl text-xs font-bold text-charcoal hover:text-white smooth-transition"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && (
                    <p className="text-[10px] text-pomy-coral font-medium">
                      ❌ Invalid code. Try code: <b>POMY10</b>
                    </p>
                  )}

                  {/* Calculations */}
                  <div className="space-y-1.5 text-xs text-slate-grey">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-charcoal font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    {couponApplied && (
                      <div className="flex justify-between text-pomy-sage">
                        <span>Discount (10%)</span>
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
                    <div className="flex justify-between text-sm font-bold text-charcoal pt-2.5 border-t border-cream">
                      <span>Total (USD)</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-2">
                    <Link
                      href="/checkout"
                      onClick={() => setCartOpen(false)}
                      className="w-full py-3.5 bg-pomy-sage hover:bg-pomy-sage/95 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg flex items-center justify-center space-x-2 smooth-transition"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
