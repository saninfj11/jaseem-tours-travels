export interface PopularTrip {
  id: string;
  badge: string;
  location: string;
  title: string;
  description: string;
  schedule: string;
  duration: string;
  priceLabel: string;
  priceSub: string;
  image: string;
  highlights: string[];
  featured?: boolean;
}

export interface DiscoverDestination {
  id: string;
  category: "International Tours" | "India & Islands" | "Umrah & Visas";
  badge: string;
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
  inquiryNote: string;
}

export interface PolaroidReview {
  id: string;
  name: string;
  trip: string;
  quote: string;
  image: string;
  tiltClass: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "919061858416";
export const WHATSAPP_DISPLAY = "+91 90618 58416";
export const SECONDARY_PHONE = "+91 96331 33977";
export const LANDLINE_PHONE = "0477 2266007";

export const POPULAR_TRIPS: PopularTrip[] = [
  {
    id: "lakshadweep",
    badge: "Flight Included • Limited Seats",
    location: "COK – AGATTI – COK",
    title: "Explore Lakshadweep",
    description:
      "Flight tickets, Entry permit, Food & A/C stay, Snorkeling, Kayaking, Glassboat, Kalpetti Island & Turtle watching.",
    schedule: "Scheduled Seasonal Departures",
    duration: "3 Nights / 4 Days",
    priceLabel: "All-Inclusive",
    priceSub: "/ Flights & Permit",
    image: "/images/trip-lakshadweep.jpg",
    highlights: [
      "COK – Agatti – COK Flight Tickets",
      "Entry Permit & Tour Guide",
      "Food & A/C Accommodation",
      "Snorkeling, Kayaking & Glassboat",
      "Kalpetti Island & Turtle Watching",
    ],
    featured: true,
  },
  {
    id: "georgia",
    badge: "International Best Seller",
    location: "Tbilisi • Gudauri • Kazbegi • Batumi",
    title: "Exploring the Beauty of Georgia",
    description:
      "Tbilisi, Gudauri snow resort, Kazbegi mountains & Batumi coastal tour with flights, hotels & transfers.",
    schedule: "Flexible Year-Round",
    duration: "Custom Itinerary",
    priceLabel: "Custom Quote",
    priceSub: "/ EMI Available",
    image: "/images/trip-georgia.jpg",
    highlights: [
      "Tbilisi Old Town & Cable Car",
      "Gudauri Snow Resort Experience",
      "Kazbegi & Gergeti Trinity Church",
      "Batumi Black Sea Coastal Tour",
    ],
  },
  {
    id: "munnar",
    badge: "Kerala Special",
    location: "Munnar, Kerala",
    title: "Misty Munnar Getaway",
    description:
      "Tea garden stays, off-road jeep trekking, waterfalls, and safe private chauffeur from Alappuzha/Kochi.",
    schedule: "Daily Departures",
    duration: "Family & Couple Staycation",
    priceLabel: "Tailored Plan",
    priceSub: "/ Private Chauffeur",
    image: "/images/trip-munnar.jpg",
    highlights: [
      "Curated Tea Garden Stays",
      "Off-Road Jeep Trekking",
      "Scenic Waterfalls & Viewpoints",
      "Safe Private Cab from Alappuzha/Kochi",
    ],
  },
  {
    id: "umrah",
    badge: "IATA Accredited",
    location: "Makkah & Madinah",
    title: "Muharram Umrah Package",
    description:
      "Direct Saudia flight from COK, stay close to both Harams in Makkah & Madinah, complete visa & guidance.",
    schedule: "July 28th Departure",
    duration: "Saudia Airlines from Kochi",
    priceLabel: "₹84,800/-",
    priceSub: "/ Per Person",
    image: "/images/trip-umrah.jpg",
    highlights: [
      "Direct Saudia Airlines from Kochi (COK)",
      "Hotels Near Both Harams",
      "Complete Umrah Visa Processing",
      "Dedicated Guidance Throughout",
    ],
  },
  {
    id: "kashmir-card",
    badge: "Family & Couple Snow",
    location: "Srinagar • Gulmarg • Pahalgam",
    title: "Snow-Capped Kashmir",
    description:
      "Enjoy snowy valleys, wooden chalets, Shikara rides on Dal Lake, and guided family sightseeing.",
    schedule: "Winter & Spring Batches",
    duration: "4 Nights / 5 Days",
    priceLabel: "Custom Quote",
    priceSub: "/ Flights Optional",
    image: "/images/dest-kashmir.jpg",
    highlights: [
      "4 Nights / 5 Days Curated Stay",
      "Gulmarg & Pahalgam Excursions",
      "Family & Toddler Friendly Stays",
    ],
  },
  {
    id: "malaysia-card",
    badge: "EMI Available",
    location: "Kuala Lumpur & Langkawi",
    title: "Hidden Gems of Malaysia",
    description:
      "Petronas Twin Towers, vibrant cityscapes, and crystal-clear Langkawi island jetties with easy EMI.",
    schedule: "Monthly & Custom Batches",
    duration: "4 Nights / 5 Days",
    priceLabel: "EMI Available",
    priceSub: "/ Flights & Hotels",
    image: "/images/dest-malaysia.jpg",
    highlights: [
      "Kuala Lumpur Skyline & Towers",
      "Langkawi Island & Jetty Tours",
      "Easy Monthly EMI Options",
    ],
  },
  {
    id: "vietnam-card",
    badge: "EMI Available",
    location: "Da Nang • Ba Na Hills • Ha Long",
    title: "Vietnam Tour Package",
    description:
      "Walk the iconic Golden Bridge in Ba Na Hills and explore misty peaks, lantern towns, and emerald bays.",
    schedule: "Year-Round Departures",
    duration: "5 Nights / 6 Days",
    priceLabel: "EMI Available",
    priceSub: "/ Visa & Flights",
    image: "/images/dest-vietnam.jpg",
    highlights: [
      "Golden Bridge at Ba Na Hills",
      "Guided Sightseeing & Transfers",
      "EMI Available for Families",
    ],
  },
  {
    id: "bali-card",
    badge: "Special Offer • EMI",
    location: "Ubud • Lempuyang • Nusa Penida",
    title: "Travel to Bali",
    description:
      "Iconic temple gates in the clouds, serene rice terraces, and beachfront stays made effortless.",
    schedule: "Weekly Departures",
    duration: "4 Nights / 5 Days",
    priceLabel: "Special Offer",
    priceSub: "/ EMI Available",
    image: "/images/dest-bali.jpg",
    highlights: [
      "Lempuyang Gate & Ubud Highlands",
      "Private Pool & Resort Options",
      "Easy EMI Plans Available",
    ],
  },
];

export const DISCOVER_DESTINATIONS: DiscoverDestination[] = [
  {
    id: "malaysia",
    category: "International Tours",
    badge: "EMI Available",
    title: "Malaysia",
    subtitle:
      "Uncovering the Hidden Gems of Malaysia — Kuala Lumpur Twin Towers & Langkawi island escapes.",
    tags: ["Kuala Lumpur", "Langkawi", "EMI Available"],
    image: "/images/dest-malaysia.jpg",
    inquiryNote: "Uncovering the Hidden Gems of Malaysia (Kuala Lumpur & Langkawi • EMI Available)",
  },
  {
    id: "vietnam",
    category: "International Tours",
    badge: "EMI Available",
    title: "Vietnam",
    subtitle:
      "Vietnam Tour Package — Da Nang Golden Bridge, Ba Na Hills cable car & scenic wonders.",
    tags: ["Da Nang", "Golden Bridge", "EMI Available"],
    image: "/images/dest-vietnam.jpg",
    inquiryNote: "Vietnam Tour Package (Da Nang Golden Bridge & scenic wonders • EMI Available)",
  },
  {
    id: "bali",
    category: "International Tours",
    badge: "Special Offer",
    title: "Bali, Indonesia",
    subtitle:
      "Travel to Bali — Iconic cloud-framed temples, lush Ubud retreats & special holiday offers.",
    tags: ["Special Offer", "EMI Available"],
    image: "/images/dest-bali.jpg",
    inquiryNote: "Travel to Bali (Special Offer • EMI Available)",
  },
  {
    id: "kashmir",
    category: "India & Islands",
    badge: "4 Nights / 5 Days",
    title: "Snow-Capped Kashmir",
    subtitle:
      "4 Nights / 5 Days family & couple snow package with pine valleys, chalets & private transfers.",
    tags: ["Family & Couple", "Snow Package"],
    image: "/images/dest-kashmir.jpg",
    inquiryNote: "Snow-Capped Kashmir (4 Nights / 5 Days family & couple snow package)",
  },
  {
    id: "saudi-visa",
    category: "Umrah & Visas",
    badge: "2 Days Processing",
    title: "Saudi Arabia 90-Day Visa",
    subtitle:
      "90 Days Umrah & Visit Visa — Fast 2-day processing with IATA-accredited air ticketing.",
    tags: ["90 Days Visa", "IATA Accredited"],
    image: "/images/dest-saudi.jpg",
    inquiryNote: "Saudi Arabia 90-Day Umrah & Visit Visa (2-day processing & Saudia flight ticketing)",
  },
  {
    id: "georgia-discover",
    category: "International Tours",
    badge: "Best Seller",
    title: "Georgia Caucasus",
    subtitle:
      "Tbilisi, Gudauri snow peaks, Kazbegi mountain monasteries & Batumi coastal charm.",
    tags: ["Tbilisi", "Kazbegi"],
    image: "/images/trip-georgia.jpg",
    inquiryNote: "Georgia Caucasus Tour (Tbilisi, Gudauri, Kazbegi & Batumi)",
  },
  {
    id: "lakshadweep-discover",
    category: "India & Islands",
    badge: "Flight Included",
    title: "Lakshadweep Islands",
    subtitle:
      "COK – Agatti – COK flights, entry permits, snorkeling, glassboat rides & turtle watching.",
    tags: ["Agatti Island", "All-Inclusive"],
    image: "/images/trip-lakshadweep.jpg",
    inquiryNote: "Lakshadweep Island Escape (COK-Agatti-COK, 3N/4D All-Inclusive)",
  },
];

export const POLAROID_REVIEWS: PolaroidReview[] = [
  {
    id: "ajesh",
    name: "Ajesh Madhu",
    trip: "Georgia Trip",
    quote:
      "From the beginning, they made our Georgia trip smooth and hassle-free, arranging flights, train tickets, hotels, and a customized itinerary.",
    image: "/images/moment-georgia.jpg",
    tiltClass: "-rotate-3 hover:rotate-0",
  },
  {
    id: "kavitha",
    name: "Minus Kavitha Kitchen",
    trip: "Lakshadweep Family Trip",
    quote:
      "Our family trip to Lakshadweep was an amazing experience from start to finish. Smooth arrangements, comfortable stay, and great island activities.",
    image: "/images/moment-lakshadweep.jpg",
    tiltClass: "-rotate-1 hover:rotate-0",
  },
  {
    id: "reshma",
    name: "Reshma Udayan",
    trip: "Munnar Staycation",
    quote:
      "Travelling with a toddler, they noted all our requirements and suggested a property perfect for our family.",
    image: "/images/moment-munnar.jpg",
    tiltClass: "rotate-0 hover:-translate-y-1",
  },
  {
    id: "nidhin",
    name: "Nidhin Anthraper",
    trip: "Flight & Visa",
    quote:
      "Helped me with both my flight ticket booking and visa process, making everything easy and hassle-free. Very responsive and professional.",
    image: "/images/moment-airport.jpg",
    tiltClass: "rotate-1 hover:rotate-0",
  },
  {
    id: "preethi",
    name: "Preethi Sridhar",
    trip: "Visit Visa",
    quote:
      "Highly recommend Yaseem for his deep knowledge of the visa application process, attention to detail, and professionalism.",
    image: "/images/moment-visa.jpg",
    tiltClass: "rotate-3 hover:rotate-0",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "emi",
    question: "Do you offer EMI options for international tour packages?",
    answer:
      "Yes! Easy EMI options are available on select international packages including Malaysia, Vietnam, and Bali. Contact our team for flexible installment plans.",
  },
  {
    id: "saudi-visa",
    question: "How fast can you process a Saudi Arabia Umrah or Visit Visa?",
    answer:
      "We process 90-day Saudi Umrah & Visit Visas in as fast as 2 working days, along with IATA-accredited Saudia and international flight bookings from Kochi.",
  },
  {
    id: "customize",
    question:
      "Can you customize family packages for Lakshadweep, Munnar, or Kashmir?",
    answer:
      "Absolutely. Whether you are traveling with toddlers, seniors, or a large group, we tailor hotels, permits, flights, and private drivers to your exact needs.",
  },
  {
    id: "location",
    question: "Where is your office located and what are your working hours?",
    answer:
      "Visit us at Mullathuvallappu–Valiyachudukadu Rd Jn, Thiruvambady P.O, Alappuzha, Kerala 688002. Open Monday to Saturday until 6:00 PM, with 24/7 phone/WhatsApp support for active travelers.",
  },
  {
    id: "flights-cabs",
    question: "Do you arrange standalone flight tickets and private cabs?",
    answer:
      "Yes, we offer discounted domestic and international airfares as an IATA-accredited agency, as well as safe chauffeur-driven transfers across Kerala.",
  },
];

export const SEARCH_DESTINATIONS = [
  "Munnar",
  "Lakshadweep",
  "Georgia",
  "Malaysia",
  "Vietnam",
  "Bali",
  "Kashmir",
  "Umrah / Saudi Visa",
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
