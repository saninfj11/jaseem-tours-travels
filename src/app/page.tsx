"use client";

import React, { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { PopularTrips } from "@/components/PopularTrips";
import { ValueAndStats } from "@/components/ValueAndStats";
import { DiscoverWorld } from "@/components/DiscoverWorld";
import { PolaroidReviews } from "@/components/PolaroidReviews";
import { FaqSection } from "@/components/FaqSection";
import { FooterBanner } from "@/components/FooterBanner";
import { InquiryModal, InquiryPrefill } from "@/components/InquiryModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PopularTrip, DiscoverDestination } from "@/data/jeseemData";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefill, setPrefill] = useState<InquiryPrefill>({});
  const [searchFilter, setSearchFilter] = useState<string | null>(null);

  const openInquiry = (nextPrefill: InquiryPrefill = {}) => {
    setPrefill(nextPrefill);
    setModalOpen(true);
  };

  const handleSearchPackages = (query: {
    destination: string;
    month: string;
    travelers: string;
  }) => {
    setSearchFilter(query.destination);
    setPrefill({
      destination: query.destination,
      month: query.month,
      travelers: query.travelers,
    });
    const el = document.getElementById("packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookTrip = (trip: PopularTrip) => {
    openInquiry({
      destination: `${trip.title} (${trip.duration})`,
      notes: `Interested in ${trip.title} — ${trip.badge}`,
    });
  };

  const handleSelectDestination = (dest: DiscoverDestination) => {
    openInquiry({
      destination: dest.inquiryNote,
    });
  };

  return (
    <main className="min-h-screen bg-white">
      <HeroSection
        onSearchPackages={handleSearchPackages}
        onOpenInquiry={openInquiry}
      />

      <PopularTrips
        selectedDestinationFilter={searchFilter}
        onClearFilter={() => setSearchFilter(null)}
        onBookTrip={handleBookTrip}
      />

      <ValueAndStats />

      <DiscoverWorld onSelectDestination={handleSelectDestination} />

      <PolaroidReviews />

      <FaqSection onOpenInquiry={openInquiry} />

      <FooterBanner />

      <InquiryModal
        isOpen={modalOpen}
        prefill={prefill}
        onClose={() => setModalOpen(false)}
      />

      <FloatingWhatsApp />
    </main>
  );
}
