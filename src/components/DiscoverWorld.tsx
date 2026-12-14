"use client";

import React, { useState, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DISCOVER_DESTINATIONS,
  DiscoverDestination,
} from "@/data/jeseemData";

interface DiscoverWorldProps {
  onSelectDestination: (dest: DiscoverDestination) => void;
}

const CATEGORIES = [
  "All",
  "International Tours",
  "India & Islands",
  "Umrah & Visas",
] as const;

export function DiscoverWorld({ onSelectDestination }: DiscoverWorldProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const scrollRef = useRef<HTMLDivElement>(null);

  const visibleItems =
    activeCategory === "All"
      ? DISCOVER_DESTINATIONS
      : DISCOVER_DESTINATIONS.filter((d) => d.category === activeCategory);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = dir === "left" ? -380 : 380;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="discover" className="bg-white py-20 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.02em]">
          Discover the World
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-sm sm:text-[15px] text-[#6B7280] leading-relaxed">
          From snowy Himalayan valleys and Southeast Asian escapes to 2-day Saudi
          visit visas — curated for every traveler with transparent pricing.
        </p>

        {/* Pill Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#111111] text-white shadow-sm"
                    : "bg-white border border-gray-200 text-[#6B7280] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Edge-Bleeding Horizontal Carousel */}
      <div className="relative mt-10">
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-16 pb-4 snap-x snap-mandatory"
        >
          {visibleItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectDestination(item)}
              className="group relative snap-start shrink-0 w-[290px] sm:w-[340px] lg:w-[375px] aspect-[4/4.6] rounded-3xl overflow-hidden bg-gray-900 cursor-pointer shadow-md hover:shadow-xl transition-all"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

              {/* Top-left Frosted Pill Badge */}
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[11px] font-medium">
                {item.badge}
              </span>

              {/* Bottom Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/80 leading-relaxed line-clamp-2">
                  {item.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-white text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#111111] transition-all shrink-0"
                    aria-label={`Get Quote for ${item.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Carousel Controls */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollCarousel("left")}
            aria-label="Scroll destinations left"
            className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel("right")}
            aria-label="Scroll destinations right"
            className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
