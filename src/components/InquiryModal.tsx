"use client";

import React, { useState, useEffect } from "react";
import { X, MessageCircle, CheckCircle2 } from "lucide-react";
import {
  SEARCH_DESTINATIONS,
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
} from "@/data/jeseemData";
import { JeseemLogo } from "./JeseemLogo";

export interface InquiryPrefill {
  destination?: string;
  month?: string;
  travelers?: string;
  notes?: string;
}

interface InquiryModalProps {
  isOpen: boolean;
  prefill: InquiryPrefill;
  onClose: () => void;
}

export function InquiryModal({ isOpen, prefill, onClose }: InquiryModalProps) {
  const [name, setName] = useState("");
  const [destination, setDestination] = useState(
    prefill.destination || "Lakshadweep"
  );
  const [month, setMonth] = useState(prefill.month || "December 2026");
  const [travelers, setTravelers] = useState(prefill.travelers || "2 Adults");
  const [notes, setNotes] = useState(prefill.notes || "");

  useEffect(() => {
    if (prefill.destination) setDestination(prefill.destination);
    if (prefill.month) setMonth(prefill.month);
    if (prefill.travelers) setTravelers(prefill.travelers);
    if (prefill.notes !== undefined) setNotes(prefill.notes);
  }, [prefill]);

  if (!isOpen) return null;

  const formattedMessage = [
    `Hello Jeseem Tours & Travels (Alappuzha)!`,
    `I would like to enquire about:`,
    `• Package / Service: ${destination}`,
    `• Preferred Travel Month: ${month}`,
    `• Travelers: ${travelers}`,
    name.trim() ? `• Name: ${name.trim()}` : null,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
    `Please share details, pricing & EMI/visa options.`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Package & Visa Enquiry"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#6B7280] hover:text-[#111111] hover:border-[#111111] transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <JeseemLogo variant="brand" className="h-9 w-auto" />
        <h3 className="mt-3 text-2xl font-bold text-[#111111] tracking-[-0.02em]">
          Plan Your Trip or Visa
        </h3>
        <p className="mt-1 text-xs sm:text-[13px] text-[#6B7280]">
          Pre-fill your details below to connect instantly with Mr. Yaseem &amp;
          our Alappuzha desk on WhatsApp ({WHATSAPP_DISPLAY}).
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            onClose();
          }}
          className="mt-5 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Arjun Menon"
              className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Destination or Visa Service
            </label>
            <input
              type="text"
              list="jeseem-destinations"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
            />
            <datalist id="jeseem-destinations">
              {SEARCH_DESTINATIONS.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Travel Month / Date
              </label>
              <input
                type="text"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Travelers
              </label>
              <input
                type="text"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111111] mb-1.5">
              Special Requirements (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Travelling with toddler, need EMI option, flights from COK..."
              className="w-full px-4 py-2.5 rounded-2xl border border-gray-200 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div className="flex items-center gap-2 text-[11.5px] text-[#6B7280] bg-[#F8F9FA] px-3.5 py-2.5 rounded-2xl">
            <CheckCircle2 className="w-4 h-4 text-[#D81B60] shrink-0" />
            <span>
              IATA-accredited ticketing • Easy EMI on Malaysia, Vietnam &amp;
              Bali • 2-day Saudi Visa
            </span>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-white text-sm font-semibold hover:bg-[#D81B60] transition-colors shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            Send Enquiry via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
