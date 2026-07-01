"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { mockBlogPosts } from "@/data/mockData";
import { Clock, User, ArrowRight } from "lucide-react";

export default function BlogLandingPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Header editorial */}
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs font-bold text-pomy-sage uppercase tracking-widest bg-pomy-sage-light px-3.5 py-1.5 rounded-full">
          The Journal
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mt-4 tracking-tight">
          Parenting & Play Chronicles
        </h1>
        <p className="text-sm text-slate-grey mt-3 leading-relaxed">
          Expert recommendations, developmental science facts, and tips to foster independent play in early childhood.
        </p>
      </div>

      {/* Blog Cards list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {mockBlogPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => router.push(`/blog/${post.slug}`)}
            className="group cursor-pointer bg-white rounded-3xl border border-sand shadow-2xs overflow-hidden flex flex-col justify-between smooth-transition hover:shadow-md"
          >
            <div className="aspect-video w-full bg-cream overflow-hidden border-b border-sand">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-[10px] text-slate-grey/85 uppercase tracking-widest font-bold">
                  <span className="text-pomy-sage">{post.category}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-lg font-display font-bold text-charcoal group-hover:text-pomy-sage smooth-transition">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-grey leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Author profile */}
              <div className="pt-6 border-t border-cream flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-9 h-9 rounded-full object-cover border border-sand bg-cream"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-charcoal">{post.author.name}</h5>
                    <p className="text-[9px] text-slate-grey">{post.author.role}</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-charcoal group-hover:translate-x-1 smooth-transition flex items-center">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}
