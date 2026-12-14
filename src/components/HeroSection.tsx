"use client";

import React, { useState } from "react";
import { MapPin, Calendar, Users } from "lucide-react";
import { SEARCH_DESTINATIONS } from "@/data/jeseemData";
import { Navbar } from "./Navbar";

interface HeroSectionProps {
  onSearchPackages: (query: {
    destination: string;
    month: string;
    travelers: string;
  }) => void;
  onOpenInquiry: (prefill?: {
    destination?: string;
    month?: string;
    travelers?: string;
  }) => void;
}

export function HeroSection({
  onSearchPackages,
  onOpenInquiry,
}: HeroSectionProps) {
  const [destination, setDestination] = useState("Lakshadweep");
  const [month, setMonth] = useState("December 2026");
  const [travelers, setTravelers] = useState("2 Adults");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchPackages({ destination, month, travelers });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] flex flex-col justify-between overflow-hidden bg-[#18181B]"
    >
      {/* Background High-Res Photography */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02]"
        style={{ backgroundImage: "url('/images/hero-munnar.jpg')" }}
        aria-hidden="true"
      />

      {/* Atmospheric Multi-Stop Gradient for High Typography Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/75"
        aria-hidden="true"
      />

      {/* Floating Glassmorphic Navbar */}
      <Navbar onOpenInquiry={onOpenInquiry} />

      {/* Center Hero Headline & Embedded Pill Search Bar */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-10 pb-24 sm:pb-28">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white/95 text-xs font-medium tracking-wide mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D81B60]" />
          Alappuzha’s Trusted Travel Partner Since 1985 • IATA Accredited
        </div>

        <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-[68px] font-bold text-white tracking-[-0.025em] leading-[1.05] drop-shadow-sm">
          Find your next
          <br />
          unforgettable journey
        </h1>

        <p className="mt-5 max-w-2xl text-sm sm:text-base lg:text-[17px] text-white/88 font-normal leading-relaxed">
          Trusted since 1985 in Alappuzha — customized international holidays,
          domestic escapes, flight ticketing, and hassle-free visit visas.
        </p>

        {/* Embedded Glassmorphic Pill Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-9 w-full max-w-4xl rounded-3xl sm:rounded-full bg-black/50 backdrop-blur-xl border border-white/25 p-2 shadow-2xl shadow-black/30 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0"
        >
          {/* Destination Field */}
          <div className="flex-1 min-w-0 flex items-center gap-2.5 px-4 py-2.5 sm:py-1.5 sm:border-r border-white/15 relative">
            <MapPin className="w-4 h-4 text-white/75 shrink-0" />
            <div className="flex flex-col items-start text-left w-full min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-white/55 font-medium">
                Destination
              </span>
              <div className="relative w-full flex items-center">
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  aria-label="Select Destination"
                  className="w-full bg-transparent text-white text-sm font-medium whitespace-nowrap focus:outline-none pr-2 cursor-pointer"
                >
                  {SEARCH_DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest} className="bg-[#18181B] text-white">
                      {dest}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Travel Month / Date Field */}
          <div className="flex-1 min-w-[165px] flex items-center gap-2.5 px-4 py-2.5 sm:py-1.5 sm:border-r border-white/15 relative">
            <Calendar className="w-4 h-4 text-white/75 shrink-0" />
            <div className="flex flex-col items-start text-left w-full min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-white/55 font-medium">
                Travel Month
              </span>
              <div className="relative w-full flex items-center">
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  aria-label="Select Travel Month"
                  className="w-full bg-transparent text-white text-sm font-medium whitespace-nowrap focus:outline-none pr-2 cursor-pointer"
                >
                  <option value="December 2026" className="bg-[#18181B] text-white">
                    December 2026
                  </option>
                  <option value="January 2027" className="bg-[#18181B] text-white">
                    January 2027
                  </option>
                  <option value="February 2027" className="bg-[#18181B] text-white">
                    February 2027
                  </option>
                  <option value="March 2027" className="bg-[#18181B] text-white">
                    March 2027
                  </option>
                  <option value="Flexible Dates" className="bg-[#18181B] text-white">
                    Flexible Dates
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Travelers Field */}
          <div className="flex-1 min-w-0 flex items-center gap-2.5 px-4 py-2.5 sm:py-1.5 relative">
            <Users className="w-4 h-4 text-white/75 shrink-0" />
            <div className="flex flex-col items-start text-left w-full min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-white/55 font-medium">
                Travelers
              </span>
              <div className="relative w-full flex items-center">
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  aria-label="Select Travelers"
                  className="w-full bg-transparent text-white text-sm font-medium whitespace-nowrap focus:outline-none pr-2 cursor-pointer"
                >
                  <option value="2 Adults" className="bg-[#18181B] text-white">
                    2 Adults
                  </option>
                  <option value="Family (2 Adults, 1 Child)" className="bg-[#18181B] text-white">
                    Family (2 Adults, 1 Child)
                  </option>
                  <option value="Family (4+ Members)" className="bg-[#18181B] text-white">
                    Family (4+ Members)
                  </option>
                  <option value="Solo Traveler" className="bg-[#18181B] text-white">
                    Solo Traveler
                  </option>
                  <option value="Group (6+)" className="bg-[#18181B] text-white">
                    Group (6+)
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Solid Pill CTA */}
          <button
            type="submit"
            className="sm:ml-2 px-6 py-3 rounded-full bg-white text-[#111111] text-sm font-semibold hover:bg-gray-100 active:scale-[0.98] transition-all whitespace-nowrap shadow-md cursor-pointer"
          >
            Find Packages
          </button>
        </form>
      </div>

      {/* Concave Curved Bottom Edge Divider (matches reference Hero bottom curve) */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 lg:h-[68px] fill-white block"
        >
          <path d="M0,0 C420,70 1020,70 1440,0 L1440,72 L0,72 Z" />
        </svg>
      </div>
    </section>
  );
}
