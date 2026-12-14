import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/jeseemData";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Hi Jeseem Tours & Travels! I'd like help with a tour package, flight ticket, or visa."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#111111] text-white text-xs sm:text-[13px] font-semibold shadow-2xl border border-white/15 hover:bg-[#25D366] hover:text-white transition-all group"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] group-hover:bg-white animate-pulse" />
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline">Chat with Jeseem</span>
    </a>
  );
}
