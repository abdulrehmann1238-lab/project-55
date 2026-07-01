"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { mockProducts } from "@/data/mockData";
import { SlidersHorizontal, Grid2X2, Grid3X3, LayoutGrid, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search parameters parsing
  const initialCategory = searchParams.get("category") || "All";
  const initialAge = searchParams.get("ageGroup") || "All";
  const initialQuery = searchParams.get("q") || "";

  // State Management
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedAge, setSelectedAge] = useState(initialAge);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");
  const [cols, setCols] = useState(3); // 2, 3, 4 column grid
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync params with states
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "All");
    setSelectedAge(searchParams.get("ageGroup") || "All");
    setSearchQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Extract unique categories
  const categories = ["All", ...Array.from(new Set(mockProducts.map((p) => p.category)))];
  const ageGroups = ["All", "0-2", "3-5", "6-8"];

  // Handle updates in URL parameters
  const updateParams = (cat: string, age: string, q: string) => {
    const params = new URLSearchParams();
    if (cat !== "All") params.set("category", cat);
    if (age !== "All") params.set("ageGroup", age);
    if (q.trim()) params.set("q", q);
    router.push(`/shop?${params.toString()}`);
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    updateParams(cat, selectedAge, searchQuery);
  };

  const handleAgeSelect = (age: string) => {
    setSelectedAge(age);
    updateParams(selectedCategory, age, searchQuery);
  };

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSelectedAge("All");
    setSearchQuery("");
    router.push("/shop");
  };

  // Filter products list
  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesAge = selectedAge === "All" || product.ageGroup === selectedAge || product.ageGroup === "all";
    const matchesSearch =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesAge && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
    return 0; // Default Featured (mock default order)
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* 1. Header Hero section */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs font-bold text-pomy-sage uppercase tracking-widest bg-pomy-sage-light px-3.5 py-1.5 rounded-full">
          The Playground
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mt-4 tracking-tight">
          Handcrafted Learning Elements
        </h1>
        <p className="text-sm text-slate-grey mt-3 leading-relaxed">
          Explore clean, Waldorf & Montessori-inspired children&rsquo;s essentials made of sustainable organic materials.
        </p>
      </div>

      {/* 2. Controls & Filters Panel */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left column: Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white p-6 rounded-3xl border border-sand shadow-2xs space-y-8">
          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase mb-3.5">
              Categories
            </h3>
            <div className="flex flex-col space-y-2">
              {categories.map((cat) => {
                const count = cat === "All" 
                  ? mockProducts.length 
                  : mockProducts.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`flex justify-between items-center text-xs font-medium py-2 px-3 rounded-xl transition-all ${
                      selectedCategory === cat
                        ? "bg-pomy-sage text-white shadow-sm"
                        : "text-slate-grey hover:bg-cream hover:text-charcoal"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      selectedCategory === cat ? "bg-white/20 text-white" : "bg-cream text-slate-grey"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Age range Milestones */}
          <div>
            <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase mb-3.5">
              Age Group
            </h3>
            <div className="flex flex-col space-y-2">
              {ageGroups.map((age) => {
                const label = age === "All" ? "All Ages" : `${age} Years`;
                return (
                  <button
                    key={age}
                    onClick={() => handleAgeSelect(age)}
                    className={`text-left text-xs font-medium py-2 px-3 rounded-xl transition-all ${
                      selectedAge === age
                        ? "bg-pomy-blue text-white shadow-sm"
                        : "text-slate-grey hover:bg-cream hover:text-charcoal"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset Filters CTA */}
          {(selectedCategory !== "All" || selectedAge !== "All" || searchQuery) && (
            <button
              onClick={handleClearFilters}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl border border-pomy-coral border-dashed hover:border-pomy-coral hover:bg-pomy-coral-light/20 text-xs font-bold text-pomy-coral smooth-transition"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </aside>

        {/* Right column: Product Catalog */}
        <div className="flex-1 w-full space-y-6">
          {/* Top filter summaries/controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-sand p-4 rounded-2xl shadow-3xs space-y-3 sm:space-y-0 w-full">
            <div className="flex items-center space-x-3 text-xs text-slate-grey">
              <span>Showing <b>{sortedProducts.length}</b> products</span>
              {searchQuery && (
                <span className="bg-cream px-2.5 py-1 rounded-lg">
                  for &ldquo;{searchQuery}&rdquo;
                </span>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* Desktop Columns Grid Controls */}
              <div className="hidden sm:flex items-center space-x-1.5 border-r border-sand pr-4">
                <button
                  onClick={() => setCols(2)}
                  className={`p-1.5 rounded-lg smooth-transition ${cols === 2 ? "bg-cream text-pomy-sage" : "text-slate-grey/60 hover:text-charcoal"}`}
                  title="2 Column Grid"
                >
                  <Grid2X2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCols(3)}
                  className={`p-1.5 rounded-lg smooth-transition ${cols === 3 ? "bg-cream text-pomy-sage" : "text-slate-grey/60 hover:text-charcoal"}`}
                  title="3 Column Grid"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCols(4)}
                  className={`p-1.5 rounded-lg smooth-transition ${cols === 4 ? "bg-cream text-pomy-sage" : "text-slate-grey/60 hover:text-charcoal"}`}
                  title="4 Column Grid"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
              </div>

              {/* Sort selector */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-grey hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-cream border border-sand rounded-xl px-2.5 py-1.5 text-charcoal font-medium focus:outline-none focus:border-pomy-sage"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">New Arrivals</option>
                </select>
              </div>

              {/* Mobile Filter toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden p-2 bg-cream rounded-xl text-charcoal border border-sand flex items-center space-x-1.5 text-xs font-semibold"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Catalog Grid */}
          <div className="w-full">
            {sortedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-sand p-8">
                <SlidersHorizontal className="h-10 w-10 text-slate-grey/30 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-charcoal">No products match filters</h3>
                <p className="text-xs text-slate-grey mt-1">Try clearing some filtering attributes to look at full catalogs.</p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-6 py-2 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-semibold smooth-transition shadow-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className={`grid gap-6 ${
                  cols === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : cols === 3
                    ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {sortedProducts.map((product) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      key={product.id}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* 3. MOBILE FILTERS SHEET DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-charcoal/40 backdrop-blur-xs"
            />
            <div className="absolute inset-y-0 left-0 max-w-full flex pr-10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                className="w-screen max-w-xs bg-cream p-6 flex flex-col h-full overflow-y-auto border-r border-sand shadow-xl"
              >
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-sand">
                  <h2 className="text-sm font-bold text-charcoal uppercase tracking-wider">Filters</h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 text-slate-grey rounded-full hover:bg-sand"
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Category filters */}
                  <div>
                    <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase mb-3">Categories</h3>
                    <div className="flex flex-col space-y-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            handleCategorySelect(cat);
                            setMobileFiltersOpen(false);
                          }}
                          className={`text-left text-xs py-2 px-3 rounded-lg ${
                            selectedCategory === cat ? "bg-pomy-sage text-white font-bold" : "text-slate-grey hover:bg-sand"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Age Group Filters */}
                  <div>
                    <h3 className="text-xs font-bold text-charcoal tracking-wide uppercase mb-3">Age Groups</h3>
                    <div className="flex flex-col space-y-1.5">
                      {ageGroups.map((age) => (
                        <button
                          key={age}
                          onClick={() => {
                            handleAgeSelect(age);
                            setMobileFiltersOpen(false);
                          }}
                          className={`text-left text-xs py-2 px-3 rounded-lg ${
                            selectedAge === age ? "bg-pomy-blue text-white font-bold" : "text-slate-grey hover:bg-sand"
                          }`}
                        >
                          {age === "All" ? "All Ages" : `${age} Years`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reset Filters CTA */}
                <button
                  onClick={() => {
                    handleClearFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="mt-auto w-full py-3 bg-white text-pomy-coral border border-pomy-coral/50 font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Clear All Filters</span>
                </button>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Icon helper since X may clash
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-4 border-pomy-sage border-t-transparent animate-spin" />
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
