"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { mockProducts } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { ProductCard } from "@/components/ProductCard";
import { Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck, ChevronDown, Star, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isProductInWishlist, addRecentlyViewed, recentlyViewed } = useApp();

  const slug = params.slug as string;
  const product = mockProducts.find((p) => p.slug === slug);

  // States
  const [activeImage, setActiveImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [reviewsList, setReviewsList] = useState(product?.reviews || []);
  
  // Accordion states
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");

  // Review Form state
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // References for scrolling
  const purchaseSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setActiveImage(product.images[0]);
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0].name);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      // Track recently viewed
      addRecentlyViewed(product.id);
      // Reset review list when product changes
      setReviewsList(product.reviews);
      setReviewSubmitted(false);
      setNewReviewAuthor("");
      setNewReviewComment("");
    }
  }, [product]);

  // Handle sticky bar visibility
  useEffect(() => {
    const handleScroll = () => {
      if (purchaseSectionRef.current) {
        const rect = purchaseSectionRef.current.getBoundingClientRect();
        // Show sticky bar when the add-to-cart button is out of the top of the viewport
        setShowStickyBar(rect.bottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <h2 className="text-xl font-bold text-charcoal">Product Not Found</h2>
        <p className="text-xs text-slate-grey mt-2">The product you are looking for does not exist or has been removed.</p>
        <button
          onClick={() => router.push("/shop")}
          className="mt-4 px-6 py-2 bg-pomy-sage text-white text-xs font-semibold rounded-xl"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const isStarred = isProductInWishlist(product.id);
  const isOutOfStock = product.stockLevel === 0;

  // Add review simulator
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const newRev = {
      id: `rev-new-${Date.now()}`,
      author: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toISOString().split("T")[0],
      comment: newReviewComment,
      verified: true,
    };

    setReviewsList([newRev, ...reviewsList]);
    setReviewSubmitted(true);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor || undefined, selectedSize || undefined);
  };

  // Related products (same category, excluding current product)
  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Recently Viewed shelves
  const recentlyViewedProducts = mockProducts.filter(
    (p) => recentlyViewed.includes(p.id) && p.id !== product.id
  );

  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Breadcrumbs */}
        <div className="text-xs text-slate-grey/85 mb-6 flex items-center space-x-1.5">
          <span className="hover:text-charcoal cursor-pointer" onClick={() => router.push("/")}>Home</span>
          <span>/</span>
          <span className="hover:text-charcoal cursor-pointer" onClick={() => router.push("/shop")}>Shop</span>
          <span>/</span>
          <span className="hover:text-charcoal cursor-pointer" onClick={() => router.push(`/shop?category=${product.category}`)}>{product.category}</span>
          <span>/</span>
          <span className="text-charcoal font-medium truncate max-w-[200px]">{product.name}</span>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Premium Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-cream rounded-3xl overflow-hidden border border-sand shadow-2xs relative">
              <img
                src={activeImage || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              {/* Star rating tag */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs py-1.5 px-3 rounded-full border border-sand flex items-center space-x-1 text-xs shadow-2xs">
                <Star className="h-3.5 w-3.5 fill-pomy-yellow text-pomy-yellow" />
                <span className="font-bold text-charcoal">{product.rating}</span>
                <span className="text-slate-grey font-medium">({reviewsList.length} reviews)</span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square w-20 rounded-2xl bg-cream overflow-hidden border smooth-transition ${
                    activeImage === img ? "border-pomy-sage ring-2 ring-pomy-sage-light" : "border-sand hover:border-slate-grey"
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Information & Form Purchase */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-pomy-sage uppercase tracking-widest bg-pomy-sage-light px-3 py-1 rounded-full">
                {product.category} • {product.ageGroup === "all" ? "All Ages" : `${product.ageGroup} Years`}
              </span>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal mt-3 tracking-tight">
                {product.name}
              </h1>
              <p className="text-xl font-bold text-charcoal mt-3">${product.price}</p>
              <p className="text-sm text-slate-grey mt-4 leading-relaxed">{product.description}</p>
            </div>

            {/* Specs Highlights */}
            <div className="grid grid-cols-3 gap-4 border-y border-sand py-4 text-center">
              <div className="flex flex-col items-center space-y-1">
                <Truck className="h-4.5 w-4.5 text-pomy-sage" />
                <span className="text-[10px] font-bold text-charcoal">Quick Shipping</span>
                <span className="text-[9px] text-slate-grey">2-4 days standard</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <RotateCcw className="h-4.5 w-4.5 text-pomy-coral" />
                <span className="text-[10px] font-bold text-charcoal">30-Day Returns</span>
                <span className="text-[9px] text-slate-grey">Free labels inside</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <ShieldCheck className="h-4.5 w-4.5 text-pomy-blue" />
                <span className="text-[10px] font-bold text-charcoal">100% Certified</span>
                <span className="text-[9px] text-slate-grey">Saliva-safe colors</span>
              </div>
            </div>

            {/* Config & Buy Panel */}
            <div ref={purchaseSectionRef} className="space-y-6">
              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2.5">
                    Select Color: <span className="font-semibold text-slate-grey">{selectedColor}</span>
                  </h4>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColor === color.name
                            ? "border-charcoal scale-105 shadow-sm"
                            : "border-transparent hover:scale-105"
                        }`}
                        title={color.name}
                      >
                        <span
                          className="w-6 h-6 rounded-full border border-sand"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2.5">
                    Select Size
                  </h4>
                  <div className="flex gap-2.5">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium border smooth-transition ${
                          selectedSize === size
                            ? "border-pomy-sage bg-pomy-sage-light/40 text-pomy-sage font-semibold"
                            : "border-sand text-slate-grey bg-white hover:border-slate-grey"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Actions buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity */}
                <div className="flex items-center justify-between border border-sand rounded-xl bg-white p-2.5 px-4 sm:w-32">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-slate-grey hover:text-charcoal p-1"
                  >
                    <Minus className="h-4.5 w-4.5" />
                  </button>
                  <span className="text-sm font-semibold text-charcoal w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-slate-grey hover:text-charcoal p-1"
                  >
                    <Plus className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-4 px-6 rounded-xl font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center space-x-2 smooth-transition ${
                    isOutOfStock
                      ? "bg-slate-grey text-white cursor-not-allowed"
                      : "bg-pomy-sage hover:bg-pomy-sage/95 text-white"
                  }`}
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="p-4 rounded-xl border border-sand bg-white hover:bg-cream text-slate-grey hover:text-pomy-coral smooth-transition"
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`h-5 w-5 ${isStarred ? "fill-pomy-coral text-pomy-coral" : ""}`} />
                </button>
              </div>

              {/* Low stock notifications */}
              {!isOutOfStock && product.stockLevel < 10 && (
                <p className="text-xs font-semibold text-pomy-coral animate-pulse">
                  ⚠️ Run quick! Only {product.stockLevel} units remaining in our Danish workshop.
                </p>
              )}
            </div>

            {/* Dynamic Accordions details */}
            <div className="border-t border-sand pt-4 space-y-3">
              {[
                {
                  id: "description",
                  title: "Product Philosophy",
                  content: product.longDescription,
                },
                {
                  id: "materials",
                  title: "Materials & Dimensions",
                  content: `Crafted from: ${product.materials}. \n\nDimensions: ${product.dimensions}.`,
                },
                {
                  id: "features",
                  title: "Key Developmental Features",
                  content: (
                    <ul className="list-disc pl-5 space-y-1">
                      {product.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="border-b border-sand pb-3">
                    <button
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="w-full flex justify-between items-center py-2.5 text-left text-xs font-bold text-charcoal uppercase tracking-wider hover:text-pomy-sage transition-colors"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown className={`h-4.5 w-4.5 text-slate-grey transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="pt-2 text-xs text-slate-grey leading-relaxed whitespace-pre-line animate-fade-in">
                        {acc.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-20 border-t border-sand pt-12">
          <h2 className="text-2xl font-display font-bold text-charcoal mb-8">
            Parent Feedback ({reviewsList.length})
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Reviews Summary */}
            <div className="bg-white p-6 rounded-3xl border border-sand h-fit space-y-4 shadow-3xs">
              <h3 className="text-sm font-bold text-charcoal uppercase tracking-wider">Overall Rating</h3>
              <div className="flex items-center space-x-3">
                <span className="text-4xl font-extrabold text-charcoal">{product.rating}</span>
                <div>
                  <div className="flex text-pomy-yellow text-sm">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-grey mt-0.5">Based on {reviewsList.length} reviews</p>
                </div>
              </div>
            </div>

            {/* Reviews List & Add Review Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Form trigger / complete */}
              <div className="bg-cream border border-sand p-6 rounded-3xl space-y-4">
                <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider">Write a review</h4>
                {reviewSubmitted ? (
                  <div className="text-xs font-medium text-pomy-sage bg-pomy-sage-light/50 p-4 rounded-xl border border-pomy-sage/20">
                    ✨ Thank you! Your review has been synchronized successfully.
                  </div>
                ) : (
                  <form onSubmit={handleAddReview} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          placeholder="e.g. Emma"
                          className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Rating</label>
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal"
                        >
                          <option value="5">5 Stars (Excellent)</option>
                          <option value="4">4 Stars (Good)</option>
                          <option value="3">3 Stars (Average)</option>
                          <option value="2">2 Stars (Poor)</option>
                          <option value="1">1 Star (Very Bad)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Comments</label>
                      <textarea
                        required
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        placeholder="What did your child love about this toy?"
                        className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal h-24 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-sm smooth-transition"
                    >
                      Post Review
                    </button>
                  </form>
                )}
              </div>

              {/* List reviews */}
              <div className="space-y-4">
                {reviewsList.length === 0 ? (
                  <p className="text-xs text-slate-grey italic py-4">No review feedback has been left yet. Be the first!</p>
                ) : (
                  reviewsList.map((rev) => (
                    <div key={rev.id} className="bg-white p-5 rounded-2xl border border-sand shadow-3xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-charcoal">{rev.author}</span>
                          {rev.verified && (
                            <span className="text-[9px] font-semibold text-pomy-sage bg-pomy-sage-light px-1.5 py-0.5 rounded-md ml-2 uppercase">
                              Verified Buyer
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-grey">{rev.date}</span>
                      </div>
                      <div className="flex text-pomy-yellow text-xs">
                        {[...Array(rev.rating)].map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                      <p className="text-xs text-slate-grey leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related Products carousel */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-sand pt-12">
            <h2 className="text-2xl font-display font-bold text-charcoal mb-8 text-center sm:text-left">
              You Might Also Love
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}

        {/* Recently viewed products */}
        {recentlyViewedProducts.length > 0 && (
          <section className="mt-20 border-t border-sand pt-12">
            <h2 className="text-2xl font-display font-bold text-charcoal mb-8 text-center sm:text-left">
              Recently Viewed Items
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {recentlyViewedProducts.map((prod) => (
                <div key={prod.id} className="bg-white rounded-2xl border border-sand p-2 hover:shadow-xs transition-shadow">
                  <Link href={`/product/${prod.slug}`}>
                    <img src={prod.images[0]} alt={prod.name} className="w-full aspect-square object-cover rounded-xl bg-sand" />
                    <h4 className="text-[11px] font-bold text-charcoal truncate mt-2 px-1">{prod.name}</h4>
                    <p className="text-[10px] font-semibold text-slate-grey px-1 mt-0.5">${prod.price}</p>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* STICKY BUY PANEL FOR SCROLL LOCK CONVERSION */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-sand px-4 py-3 shadow-md flex items-center justify-between"
          >
            <div className="mx-auto max-w-7xl w-full flex items-center justify-between">
              <div className="flex items-center space-x-3 min-w-0 pr-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-10 w-10 rounded-lg object-cover bg-sand hidden sm:block border border-cream"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-charcoal truncate max-w-[160px] sm:max-w-xs">{product.name}</h4>
                  <p className="text-[10px] font-semibold text-slate-grey">${product.price}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 shrink-0">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center space-x-1.5 smooth-transition shadow-xs ${
                    isOutOfStock
                      ? "bg-slate-grey text-white cursor-not-allowed"
                      : "bg-pomy-sage hover:bg-pomy-sage/95 text-white"
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>{isOutOfStock ? "Sold Out" : "Add to Cart"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
