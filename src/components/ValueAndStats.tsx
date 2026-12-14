import React from "react";
import { Star } from "lucide-react";

const METRICS = [
  {
    value: "1985",
    label: "Established legacy of trusted travel & ticketing excellence in Kerala",
  },
  {
    value: "5.0 ★",
    label: "Rated 5.0/5 by 129+ happy families, solo travelers & pilgrims",
  },
  {
    value: "2 Days",
    label: "Express 90-day Saudi & international visit visa processing",
  },
];

export function ValueAndStats() {
  return (
    <>
      {/* Section 3: Brand Value Proposition & Trust */}
      <section className="topo-bg py-20 sm:py-28 px-4 sm:px-8 border-t border-gray-100/70">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-medium text-[#6B7280] tracking-wide">
            Travel made simple, backed by 40+ years in Alappuzha.
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.025em] leading-[1.1]">
            We make planning effortless so you can focus on what really matters
          </h2>

          {/* Overlapping Traveler Avatars + 5.0 Star Cluster */}
          <div className="mt-10 flex flex-col items-center">
            <div className="flex items-center -space-x-2.5">
              <img
                src="/images/moment-georgia.jpg"
                alt="Ajesh Madhu"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <img
                src="/images/moment-lakshadweep.jpg"
                alt="Lakshadweep Family Traveler"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <img
                src="/images/moment-munnar.jpg"
                alt="Reshma Udayan"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <img
                src="/images/moment-airport.jpg"
                alt="Nidhin Anthraper"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <span className="w-10 h-10 rounded-full bg-[#111111] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white shadow-sm">
                129+
              </span>
            </div>

            <div className="mt-3.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#111111]">
              <div className="flex items-center gap-0.5 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B]" />
                ))}
              </div>
              <span>5.0 ★ Rating across 129+ Google Reviews</span>
            </div>

            <p className="mt-2 max-w-md text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
              40+ years of trusted service from Alappuzha — stress-free planning,
              transparent pricing, and 24/7 trip follow-up.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Key Metrics Banner (Perforated Boarding-Pass Cards) */}
      <section className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden bg-[#0F2933]">
        {/* Ocean Aerial Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/stats-ocean.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/50"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <p className="text-center text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-8 sm:mb-10">
            Trusted by thousands of families, pilgrims &amp; explorers across Kerala
          </p>

          {/* 3 Perforated Ticket / Boarding-Pass Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-2 items-stretch">
            {METRICS.map((metric) => (
              <div
                key={metric.value}
                className="ticket-card px-7 py-8 sm:px-8 sm:py-9 flex flex-col justify-between shadow-2xl min-h-[230px]"
              >
                {/* Top Half: Oversized Display Metric */}
                <div className="pt-2 pb-7">
                  <div className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#111111] tracking-[-0.03em] leading-none">
                    {metric.value}
                  </div>
                </div>

                {/* Perforated Dashed Divider with Side Punch-Out Notches */}
                <div className="relative flex items-center my-2">
                  <span
                    className="absolute -left-10 w-5 h-5 rounded-full bg-[#0E2B35]/90"
                    aria-hidden="true"
                  />
                  <div className="w-full border-t-2 border-dashed border-gray-300" />
                  <span
                    className="absolute -right-10 w-5 h-5 rounded-full bg-[#0E2B35]/90"
                    aria-hidden="true"
                  />
                </div>

                {/* Bottom Half: Description */}
                <div className="pt-5 pb-1">
                  <p className="text-[13px] sm:text-sm text-[#6B7280] leading-relaxed">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
