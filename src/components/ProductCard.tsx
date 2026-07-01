"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Product } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isProductInWishlist, addToCart } = useApp();
  const [hovered, setHovered] = useState(false);

  const isStarred = isProductInWishlist(product.id);

  // Check stock levels
  const isOutOfStock = product.stockLevel === 0;
  const isLowStock = product.stockLevel > 0 && product.stockLevel < 10;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) {
      addToCart(product, 1);
    }
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-3xl border border-sand shadow-2xs hover:shadow-md smooth-transition overflow-hidden flex flex-col h-full"
    >
      {/* 1. Image Canvas & Badges */}
      <div className="relative aspect-square w-full bg-cream overflow-hidden border-b border-cream">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* Main Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              hovered && product.images[1] ? "opacity-0" : "opacity-100"
            }`}
          />
          
          {/* Hover Image */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate`}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </Link>

        {/* Dynamic Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-1.5 z-10 pointer-events-none">
          {product.isBestSeller && (
            <span className="px-3 py-1 bg-pomy-yellow text-[10px] font-bold text-charcoal rounded-full uppercase tracking-wider shadow-2xs">
              Bestseller
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-3 py-1 bg-pomy-blue text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-2xs">
              New
            </span>
          )}
          {isOutOfStock ? (
            <span className="px-3 py-1 bg-slate-grey text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-2xs">
              Out of stock
            </span>
          ) : isLowStock ? (
            <span className="px-3 py-1 bg-pomy-coral text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-2xs">
              Only {product.stockLevel} left
            </span>
          ) : null}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white border border-sand text-slate-grey hover:text-pomy-coral shadow-2xs hover:shadow-xs hover:scale-105 active:scale-95 smooth-transition"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`h-4.5 w-4.5 smooth-transition ${
              isStarred ? "fill-pomy-coral text-pomy-coral" : ""
            }`}
          />
        </button>

        {/* Hover Action Overlay Overlay */}
        <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 space-x-2">
          <Link
            href={`/product/${product.slug}`}
            className="p-3 bg-white hover:bg-cream rounded-full border border-sand text-charcoal shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Link>
          {!isOutOfStock && (
            <button
              onClick={handleAddToCart}
              className="p-3 bg-pomy-sage hover:bg-pomy-sage/95 text-white rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
              title="Add to Cart"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Text Information */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[10px] font-bold text-slate-grey/85 uppercase tracking-widest">
          {product.category}
        </span>
        <h3 className="text-sm font-semibold text-charcoal mt-1 group-hover:text-pomy-sage smooth-transition">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* Stars */}
        <div className="flex items-center space-x-1 mt-2">
          <div className="flex text-pomy-yellow">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-xs">
                ★
              </span>
            ))}
          </div>
          <span className="text-[10px] text-slate-grey font-medium mt-0.5">
            ({product.reviewsCount})
          </span>
        </div>

        {/* Price Row */}
        <div className="flex items-baseline space-x-2 mt-4 pt-3 border-t border-cream">
          <span className="text-sm font-bold text-charcoal">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-slate-grey/65 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
