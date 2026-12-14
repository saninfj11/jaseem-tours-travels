import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import { JeseemLogo } from "./JeseemLogo";
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  SECONDARY_PHONE,
  LANDLINE_PHONE,
} from "@/data/jeseemData";

export function FooterBanner() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello Mr. Yaseem & Jeseem Tours & Travels team, I would like to plan a trip / enquire about packages & visas."
  );

  return (
    <div id="contact" className="relative bg-[#111111]">
      {/* Section 8a: Bottom Conversion Banner with Curved Top Edge */}
      <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center justify-center overflow-hidden bg-[#18181B]">
        {/* Atmospheric Mountain Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/promo-mountains.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-[#111111]"
          aria-hidden="true"
        />

        {/* Concave Curved White Top Divider (matches reference Promo Banner top curve) */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 z-20 overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 76"
            preserveAspectRatio="none"
            className="w-full h-11 sm:h-16 lg:h-[74px] fill-[#fafafa] block"
          >
            <path d="M0,0 L1440,0 L1440,76 C1020,8 420,8 0,76 Z" />
          </svg>
        </div>

        {/* Banner Content */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8 pt-16 pb-14 text-center">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-[-0.025em] leading-[1.1]">
            Ready to Plan Your Next Trip?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-white/85 leading-relaxed">
            Talk directly with Mr. Yaseem &amp; our Alappuzha travel experts for
            custom itineraries, best flight fares, and instant visa assistance.
          </p>

          <div className="mt-8">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#111111] text-sm font-semibold shadow-xl hover:bg-gray-100 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Chat on WhatsApp ({WHATSAPP_DISPLAY})
            </a>
          </div>
        </div>
      </section>

      {/* Section 8b: Dark-Mode Footer (#111111) */}
      <footer className="bg-[#111111] text-white pt-14 pb-24 sm:pb-24 px-4 sm:px-8 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Col 1: Brand */}
            <div className="lg:col-span-4 space-y-4">
              <JeseemLogo variant="white" showTagline className="h-12 w-auto" />
              <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-xs">
                Serving travelers since 1985 • IATA Accredited Agency. Customized
                holidays, Umrah pilgrimage, flight ticketing &amp; global visit
                visas from Alappuzha, Kerala.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#D81B60] hover:text-white transition"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#D81B60] hover:text-white transition"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jeseem+Tours+and+Travels+Alappuzha"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps"
                  className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#D81B60] hover:text-white transition"
                >
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Top Packages */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">
                Top Packages
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-400">
                {[
                  "Lakshadweep",
                  "Georgia",
                  "Munnar",
                  "Kashmir",
                  "Malaysia",
                  "Vietnam",
                  "Bali",
                  "Muharram Umrah",
                ].map((pkg) => (
                  <li key={pkg}>
                    <a
                      href="#packages"
                      className="hover:text-white transition-colors"
                    >
                      {pkg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-400">
                {[
                  "International Holidays",
                  "Domestic Tours",
                  "90-Day Saudi Visa",
                  "Global Visit Visas",
                  "Flight Ticketing",
                  "Cab Transfers",
                ].map((service) => (
                  <li key={service}>
                    <a
                      href="#discover"
                      className="hover:text-white transition-colors"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Visit & Contact */}
            <div className="lg:col-span-4 space-y-3.5 text-xs sm:text-[13px] text-gray-400">
              <h3 className="text-sm font-semibold text-white mb-4">
                Visit &amp; Contact
              </h3>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D81B60] shrink-0 mt-0.5" />
                <span>
                  Mullathuvallappu–Valiyachudukadu Rd Jn, Thiruvambady P.O,
                  Alappuzha, Kerala 688002
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D81B60] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <a href="tel:+919061858416" className="hover:text-white">
                    {WHATSAPP_DISPLAY}
                  </a>
                  <span>|</span>
                  <a href="tel:+919633133977" className="hover:text-white">
                    {SECONDARY_PHONE}
                  </a>
                  <span>|</span>
                  <a href="tel:04772266007" className="hover:text-white">
                    {LANDLINE_PHONE}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D81B60] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-2">
                  <a
                    href="mailto:jeseemtravels@gmail.com"
                    className="hover:text-white"
                  >
                    jeseemtravels@gmail.com
                  </a>
                  <span>|</span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" />
                    www.jeseemtours.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D81B60] shrink-0 mt-0.5" />
                <span>Open Mon–Sat · Closes 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© 2026 Jeseem Tours &amp; Travels, Alappuzha. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#faq" className="hover:text-gray-300 transition">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#faq" className="hover:text-gray-300 transition">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
