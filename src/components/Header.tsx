"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Heart, User, X, Menu } from "lucide-react";
import { useApp } from "../context/AppContext";
import { mockProducts, mockBlogPosts } from "../data/mockData";

export const Header: React.FC = () => {
  const { 
    cart, 
    wishlist, 
    cartOpen, 
    setCartOpen, 
    searchOpen, 
    setSearchOpen, 
    user 
  } = useApp();
  
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState<{
    products: typeof mockProducts;
    blogs: typeof mockBlogPosts;
    categories: string[];
  }>({ products: [], blogs: [], categories: [] });
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus input when search is opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Handle predictive search
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchSuggestions({ products: [], blogs: [], categories: [] });
      return;
    }

    const query = searchQuery.toLowerCase();
    
    // Filter mock data
    const matchedProducts = mockProducts.filter(
      (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
    ).slice(0, 3);

    const matchedBlogs = mockBlogPosts.filter(
      (b) => b.title.toLowerCase().includes(query) || b.excerpt.toLowerCase().includes(query)
    ).slice(0, 2);

    const allCategories = Array.from(new Set(mockProducts.map((p) => p.category)));
    const matchedCategories = allCategories.filter((c) => c.toLowerCase().includes(query));

    setSearchSuggestions({
      products: matchedProducts,
      blogs: matchedBlogs,
      categories: matchedCategories,
    });
  }, [searchQuery]);

  // Close search/mobile menu on route change
  useEffect(() => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setSearchQuery("");
  }, [pathname, setSearchOpen]);

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-sand bg-cream/80 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex p-2 text-charcoal md:hidden hover:text-pomy-sage"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Logo */}
            <div className="flex-1 flex justify-center md:justify-start">
              <Link href="/" className="flex items-center space-x-2 group">
                <span className="text-3xl font-display font-bold tracking-tight text-charcoal smooth-transition group-hover:text-pomy-sage">
                  Pomy
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-pomy-coral group-hover:scale-125 smooth-transition" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
              {[
                { label: "Shop All", href: "/shop" },
                { label: "Our Story", href: "/about" },
                { label: "Learning Hub", href: "/resources" },
                { label: "Journal", href: "/blog" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-2 text-charcoal hover:text-pomy-sage smooth-transition ${
                    pathname === link.href ? "text-pomy-sage" : ""
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-pomy-sage" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Header Actions */}
            <div className="flex-1 flex justify-end items-center space-x-4">
              {/* Search Trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-charcoal hover:text-pomy-sage transition-colors"
                aria-label="Search products"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/account?tab=wishlist"
                className="p-2 text-charcoal hover:text-pomy-sage transition-colors relative"
                aria-label="View Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-pomy-coral text-[9px] font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account Profile Link */}
              <Link
                href="/account"
                className="p-2 text-charcoal hover:text-pomy-sage transition-colors flex items-center space-x-1"
                aria-label="My Account"
              >
                <User className="h-5 w-5" />
                {user && (
                  <span className="hidden lg:inline text-xs max-w-[80px] truncate opacity-85">
                    {user.name.split(" ")[0]}
                  </span>
                )}
              </Link>

              {/* Cart Toggle */}
              <button
                onClick={() => setCartOpen(true)}
                className="p-2 text-charcoal hover:text-pomy-sage transition-colors relative bg-white rounded-full shadow-sm hover:shadow-md smooth-transition border border-sand"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-5 w-5 text-pomy-sage" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-pomy-yellow text-[10px] font-bold text-charcoal shadow-sm">
                    {totalCartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 1. PREDICTIVE SEARCH SCREEN OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/40 backdrop-blur-sm">
          <div className="mx-auto max-w-3xl mt-20 px-4">
            <div className="overflow-hidden rounded-2xl bg-cream border border-sand shadow-2xl transition-all">
              {/* Search Header Input */}
              <div className="flex items-center px-4 py-4 bg-white border-b border-sand">
                <Search className="h-5 w-5 text-slate-grey mr-3" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search products, activities, journal guides..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-base border-0 focus:outline-none focus:ring-0 text-charcoal placeholder-slate-grey/60"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full p-1.5 hover:bg-cream transition-colors text-slate-grey"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Search Results / Suggestions */}
              <div className="max-h-[480px] overflow-y-auto p-6 space-y-6">
                {searchQuery.trim().length < 2 ? (
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-3">
                      Popular Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {["Wooden Blocks", "Montessori", "Puzzles", "Backpacks", "Bedtime Book", "Printables"].map(
                        (tag) => (
                          <button
                            key={tag}
                            onClick={() => setSearchQuery(tag)}
                            className="px-3.5 py-1.5 rounded-full bg-white border border-sand hover:border-pomy-sage hover:bg-pomy-sage-light text-xs text-charcoal smooth-transition"
                          >
                            {tag}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    {/* No matches */}
                    {searchSuggestions.products.length === 0 &&
                      searchSuggestions.blogs.length === 0 &&
                      searchSuggestions.categories.length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-sm text-slate-grey">
                            No matches found for &ldquo;{searchQuery}&rdquo;. Try another term.
                          </p>
                        </div>
                      )}

                    {/* Category matches */}
                    {searchSuggestions.categories.length > 0 && (
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-2">
                          Categories
                        </h3>
                        <ul className="space-y-1">
                          {searchSuggestions.categories.map((cat) => (
                            <li key={cat}>
                              <Link
                                href={`/shop?category=${cat}`}
                                className="block py-1 text-sm text-charcoal hover:text-pomy-sage"
                              >
                                Shop in <span className="font-semibold">{cat}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Product matches */}
                    {searchSuggestions.products.length > 0 && (
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-3">
                          Products
                        </h3>
                        <div className="space-y-3">
                          {searchSuggestions.products.map((prod) => (
                            <Link
                              key={prod.id}
                              href={`/product/${prod.slug}`}
                              className="flex items-center space-x-4 p-2 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-sand"
                            >
                              <img
                                src={prod.images[0]}
                                alt={prod.name}
                                className="h-12 w-12 rounded-lg object-cover bg-sand"
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-charcoal truncate">
                                  {prod.name}
                                </h4>
                                <p className="text-xs text-slate-grey truncate">
                                  {prod.category} • {prod.ageGroup} Years
                                </p>
                              </div>
                              <span className="text-sm font-semibold text-charcoal">
                                ${prod.price}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Article matches */}
                    {searchSuggestions.blogs.length > 0 && (
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-slate-grey uppercase mb-3">
                          Journal Articles
                        </h3>
                        <div className="space-y-2">
                          {searchSuggestions.blogs.map((blog) => (
                            <Link
                              key={blog.id}
                              href={`/blog/${blog.slug}`}
                              className="block p-3 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-sand"
                            >
                              <h4 className="text-sm font-medium text-charcoal">
                                {blog.title}
                              </h4>
                              <p className="text-xs text-slate-grey line-clamp-1 mt-0.5">
                                {blog.excerpt}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. MOBILE MENU DRAWER OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Overlay backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-charcoal/30 backdrop-blur-xs"
          />

          {/* Drawer content */}
          <div className="relative w-full max-w-xs bg-cream p-6 flex flex-col justify-between shadow-2xl h-full">
            <div>
              <div className="flex items-center justify-between mb-8">
                <Link href="/" className="flex items-center space-x-2">
                  <span className="text-2xl font-display font-bold text-charcoal">
                    Pomy
                  </span>
                  <span className="w-2 h-2 rounded-full bg-pomy-coral" />
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-slate-grey hover:bg-sand"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col space-y-5 text-lg font-medium tracking-wide">
                <Link href="/shop" className="hover:text-pomy-sage">
                  Shop All
                </Link>
                <Link href="/about" className="hover:text-pomy-sage">
                  Our Story
                </Link>
                <Link href="/resources" className="hover:text-pomy-sage">
                  Learning Hub
                </Link>
                <Link href="/blog" className="hover:text-pomy-sage">
                  Journal
                </Link>
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="border-t border-sand pt-6 space-y-4">
              <Link
                href="/account"
                className="flex items-center space-x-2 text-sm text-charcoal hover:text-pomy-sage"
              >
                <User className="h-5 w-5" />
                <span>{user ? `Hello, ${user.name.split(" ")[0]}` : "Sign In / Register"}</span>
              </Link>
              <div className="text-xs text-slate-grey opacity-60">
                PomyShop.com • Denmark
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
