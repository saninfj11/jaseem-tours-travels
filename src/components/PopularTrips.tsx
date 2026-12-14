"use client";

import React, { useState } from "react";
import { Calendar, Clock, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { POPULAR_TRIPS, PopularTrip } from "@/data/jeseemData";

interface PopularTripsProps {
  selectedDestinationFilter?: string | null;
  onClearFilter?: () => void;
  onBookTrip: (trip: PopularTrip) => void;
}

export function PopularTrips({
  selectedDestinationFilter,
  onClearFilter,
  onBookTrip,
}: PopularTripsProps) {
  const [page, setPage] = useState(0);
  const perPage = 4;
  const totalPages = Math.ceil(POPULAR_TRIPS.length / perPage);

  // If user searched from the hero search bar, surface matching trip first or show full grid
  const filteredList = selectedDestinationFilter
    ? [
        ...POPULAR_TRIPS.filter(
          (t) =>
            t.title.toLowerCase().includes(selectedDestinationFilter.toLowerCase()) ||
            t.location.toLowerCase().includes(selectedDestinationFilter.toLowerCase()) ||
            (selectedDestinationFilter.toLowerCase().includes("umrah") &&
              t.id === "umrah")
        ),
        ...POPULAR_TRIPS.filter(
          (t) =>
            !(
              t.title.toLowerCase().includes(selectedDestinationFilter.toLowerCase()) ||
              t.location.toLowerCase().includes(selectedDestinationFilter.toLowerCase()) ||
              (selectedDestinationFilter.toLowerCase().includes("umrah") &&
                t.id === "umrah")
            )
        ),
      ]
    : POPULAR_TRIPS;

  const currentTrips = filteredList.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="packages" className="bg-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.02em]">
            Our Popular Trips
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#6B7280] leading-relaxed">
            Discover where Alappuzha and Kerala families are traveling this season — from
            Lakshadweep coral lagoons and misty Munnar hills to Georgia and Makkah.
          </p>

          {selectedDestinationFilter && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D81B60]/10 text-[#D81B60] text-xs font-semibold">
              <span>Prioritizing matches for &ldquo;{selectedDestinationFilter}&rdquo;</span>
              <button
                type="button"
                onClick={onClearFilter}
                className="underline hover:text-[#111111] cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* 4-Column Package Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {currentTrips.map((trip, index) => {
            const isPrimaryButton = index === 0;
            return (
              <article
                key={trip.id}
                className="group flex flex-col justify-between bg-white"
              >
                <div>
                  {/* Rounded Photo Container with Frosted Pill Badge */}
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 pointer-events-none" />
                    <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-white/25 backdrop-blur-md border border-white/30 text-white text-[11px] font-medium tracking-wide shadow-sm">
                      {trip.badge}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="pt-4">
                    <p className="text-[11px] font-semibold text-[#D81B60] tracking-wide uppercase">
                      {trip.location}
                    </p>
                    <h3 className="mt-1 text-[17px] font-bold text-[#111111] tracking-[-0.01em] leading-snug">
                      {trip.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#6B7280] leading-relaxed line-clamp-3">
                      {trip.description}
                    </p>

                    <div className="mt-3.5 space-y-1.5 text-[12px] text-[#6B7280]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{trip.schedule}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{trip.duration}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[18px] font-bold text-[#111111] tracking-tight">
                        {trip.priceLabel}
                      </span>
                      <span className="text-xs text-[#6B7280]">{trip.priceSub}</span>
                    </div>
                  </div>
                </div>

                {/* Pill CTA Button */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onBookTrip(trip)}
                    className={`px-6 py-2.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                      isPrimaryButton
                        ? "bg-[#111111] text-white hover:bg-[#D81B60] shadow-sm"
                        : "border border-gray-200 text-[#111111] bg-white hover:bg-[#111111] hover:text-white hover:border-[#111111]"
                    }`}
                  >
                    {trip.priceLabel === "₹84,800/-" ? "Book Now" : "Enquire"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots + EMI Notice Bar */}
        <div className="mt-12 flex flex-col items-center gap-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous packages"
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#6B7280] hover:border-[#111111] hover:text-[#111111] transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                className={`w-8 h-8 rounded-full text-xs font-semibold transition cursor-pointer ${
                  page === idx
                    ? "bg-[#111111] text-white"
                    : "border border-gray-200 text-[#6B7280] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next packages"
              className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-[#D81B60] transition cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8F9FA] border border-gray-200/80 text-xs font-medium text-[#18181B]">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>
              <strong className="font-semibold text-[#111111]">
                EMI Available on International Packages
              </strong>{" "}
              — Flexible monthly plans for Malaysia, Vietnam, Bali &amp; Georgia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
