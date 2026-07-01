"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { mockBlogPosts, mockProducts } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { ArrowLeft, Clock, Calendar, User, BookOpen } from "lucide-react";
import Link from "next/link";

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();

  const slug = params.slug as string;
  const post = mockBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <h2 className="text-xl font-bold text-charcoal">Article Not Found</h2>
        <p className="text-xs text-slate-grey mt-2">The parenting journal article you requested could not be found.</p>
        <button
          onClick={() => router.push("/blog")}
          className="mt-4 px-6 py-2 bg-pomy-sage text-white text-xs font-semibold rounded-xl"
        >
          Return to Journal
        </button>
      </div>
    );
  }

  // Suggest relevant products (e.g. Wooden blocks for toys or Montessori topics)
  const suggestedProducts = mockProducts.slice(0, 2);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
      
      {/* Back button and breadcrumbs */}
      <button
        onClick={() => router.push("/blog")}
        className="flex items-center space-x-1.5 text-xs text-slate-grey hover:text-charcoal transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Chronicles</span>
      </button>

      {/* Main article summary */}
      <div className="space-y-6 pb-8 border-b border-sand">
        <span className="text-[10px] font-bold text-pomy-sage uppercase tracking-widest bg-pomy-sage-light px-3 py-1 rounded-full">
          {post.category}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-charcoal tracking-tight leading-tight">
          {post.title}
        </h1>
        
        {/* Date / Read time */}
        <div className="flex flex-wrap gap-4 text-xs text-slate-grey">
          <span className="flex items-center"><Calendar className="h-4 w-4 mr-1.5" /> {post.date}</span>
          <span className="flex items-center"><Clock className="h-4 w-4 mr-1.5" /> {post.readTime}</span>
        </div>

        {/* Author Card */}
        <div className="flex items-center space-x-3 pt-2">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover border border-sand bg-cream"
          />
          <div>
            <h4 className="text-xs font-bold text-charcoal">{post.author.name}</h4>
            <p className="text-[9px] text-slate-grey">{post.author.role}</p>
          </div>
        </div>
      </div>

      {/* Article Cover Image */}
      <div className="aspect-video w-full rounded-[32px] overflow-hidden border border-sand bg-cream mt-8 shadow-xs">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      {/* Article Body Content */}
      <div className="mt-10 prose prose-slate max-w-none text-xs sm:text-sm text-slate-grey leading-relaxed space-y-6">
        {/* Render markdown-like sections manually to look beautiful and avoid package warnings */}
        {post.content.split("\n\n").map((paragraph, index) => {
          if (paragraph.startsWith("###")) {
            return (
              <h3 key={index} className="text-lg font-display font-bold text-charcoal pt-4">
                {paragraph.replace("###", "").trim()}
              </h3>
            );
          }
          if (paragraph.startsWith("##")) {
            return (
              <h2 key={index} className="text-xl font-display font-bold text-charcoal pt-6 border-b border-cream pb-2">
                {paragraph.replace("##", "").trim()}
              </h2>
            );
          }
          return <p key={index} className="whitespace-pre-wrap">{paragraph}</p>;
        })}
      </div>

      {/* Related Products integration */}
      <section className="mt-16 pt-12 border-t border-sand">
        <div className="bg-cream rounded-3xl p-6 sm:p-8 border border-sand shadow-3xs flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="space-y-2 text-center md:text-left max-w-md">
            <h3 className="text-base font-display font-bold text-charcoal">Fostering Natural Play at Home</h3>
            <p className="text-xs text-slate-grey leading-relaxed">
              Explore Montessori elements crafted from raw sustainable materials, matching our design criteria.
            </p>
            <Link href="/shop" className="text-xs font-bold text-pomy-sage hover:underline mt-2.5 inline-block">
              Explore playrooms catalog &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto md:min-w-[360px]">
            {suggestedProducts.map((prod) => (
              <div key={prod.id} className="bg-white p-3 rounded-2xl border border-sand flex items-center space-x-3 text-xs shadow-3xs">
                <img src={prod.images[0]} alt={prod.name} className="w-10 h-10 object-cover rounded-lg bg-sand" />
                <div className="min-w-0">
                  <h4 className="font-bold text-charcoal truncate max-w-[120px]">{prod.name}</h4>
                  <p className="text-[10px] text-slate-grey">${prod.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
