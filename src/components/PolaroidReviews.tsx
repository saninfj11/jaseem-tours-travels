import React from "react";
import { Star } from "lucide-react";
import { POLAROID_REVIEWS } from "@/data/jeseemData";

export function PolaroidReviews() {
  return (
    <section
      id="reviews"
      className="topo-bg py-20 sm:py-28 overflow-hidden border-t border-gray-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
        <p className="text-xs sm:text-[13px] font-medium text-[#6B7280] tracking-wide">
          Real stories from verified Google reviewers
        </p>
        <h2 className="mt-3 max-w-2xl mx-auto text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.02em] leading-[1.15]">
          Moments that made every journey unforgettable
        </h2>
      </div>

      {/* Edge-Bleeding Tilted Polaroid Showcase */}
      <div className="mt-14 px-4 sm:px-6 max-w-[1440px] mx-auto">
        <div className="flex items-stretch justify-start xl:justify-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-7 px-3">
          {POLAROID_REVIEWS.map((review) => (
            <article
              key={review.id}
              className={`shrink-0 w-[230px] sm:w-[240px] xl:w-[238px] bg-white p-3 pb-5 rounded-sm shadow-[0_12px_32px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300 ${review.tiltClass}`}
            >
              {/* Polaroid Photo Window */}
              <div className="aspect-square w-full overflow-hidden bg-gray-100">
                <img
                  src={review.image}
                  alt={`${review.name} - ${review.trip}`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Thicker Bottom Caption Area */}
              <div className="pt-3.5 text-left">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[14px] font-bold text-[#111111] truncate">
                    {review.name}
                  </h3>
                  <div className="flex items-center gap-0.5 text-[#F59E0B] shrink-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-[#F59E0B]" />
                    ))}
                  </div>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D81B60] mt-0.5">
                  {review.trip}
                </p>
                <p className="mt-2 text-[11.5px] text-[#6B7280] leading-relaxed line-clamp-4">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA Below */}
      <div className="mt-8 text-center px-4">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Jeseem+Tours+and+Travels+Alappuzha"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#111111] text-white text-[13px] font-semibold shadow-md hover:bg-[#D81B60] transition-colors"
        >
          Read All 129 Google Reviews
        </a>
      </div>
    </section>
  );
}
