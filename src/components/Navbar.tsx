"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { JeseemLogo } from "./JeseemLogo";

interface NavbarProps {
  onOpenInquiry: (prefill?: { destination?: string }) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "Tour Packages", href: "#packages" },
  { label: "Umrah & Visa", href: "#discover" },
  { label: "Destinations", href: "#discover" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [activeLabel, setActiveLabel] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 w-full pt-5 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Jeseem Logo + Since 1985 badge */}
        <a
          href="#home"
          onClick={() => setActiveLabel("Home")}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Jeseem Tours & Travels Home"
        >
          <JeseemLogo variant="white" className="h-9 sm:h-11 w-auto drop-shadow-sm" />
          <span className="hidden xl:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide bg-white/15 text-white border border-white/25 backdrop-blur-md">
            Since 1985
          </span>
        </a>

        {/* Center: Glassmorphic Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-lg shadow-black/5"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeLabel === item.label;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveLabel(item.label)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#111111] shadow-sm font-semibold"
                    : "text-white/90 hover:text-white hover:bg-white/15"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Enquire Now Solid Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenInquiry({})}
            className="px-5 py-2.5 rounded-full bg-white text-[#111111] text-[13px] font-semibold shadow-md hover:bg-gray-100 active:scale-[0.98] transition-all cursor-pointer"
          >
            Enquire Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white hover:bg-white/30 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-auto max-w-md rounded-3xl bg-[#111111]/92 backdrop-blur-xl border border-white/15 p-4 shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveLabel(item.label);
                  setMobileOpen(false);
                }}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-white/90 hover:bg-white/15 hover:text-white transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
