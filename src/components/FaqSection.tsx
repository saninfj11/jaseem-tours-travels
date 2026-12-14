"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/jeseemData";

interface FaqSectionProps {
  onOpenInquiry: (prefill?: { destination?: string }) => void;
}

export function FaqSection({ onOpenInquiry }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="faq" className="topo-bg py-20 sm:py-24 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.02em]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#6B7280] leading-relaxed">
            Got questions before planning your trip or visa? Here’s everything
            travelers from Alappuzha and across Kerala ask us most.
          </p>
        </div>

        {/* Single-Column Clean Accordion */}
        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-white border transition-all ${
                  isOpen
                    ? "border-gray-200 shadow-sm"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 text-left cursor-pointer"
                >
                  <span className="text-[15px] sm:text-base font-semibold text-[#111111]">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#111111] text-white"
                        : "border border-gray-200 text-[#6B7280]"
                    }`}
                  >
                    {isOpen ? (
                      <ArrowUp className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowDown className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[13.5px] sm:text-sm text-[#6B7280] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <button
            type="button"
            onClick={() => onOpenInquiry({})}
            className="px-7 py-3 rounded-full bg-[#111111] text-white text-[13px] font-semibold shadow-md hover:bg-[#D81B60] transition-colors cursor-pointer"
          >
            Ask Another Question
          </button>
        </div>
      </div>
    </section>
  );
}
