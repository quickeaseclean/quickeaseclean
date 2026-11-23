import { Car, Droplets, Lightbulb, ShieldCheck, Sparkles, Sticker } from "lucide-react";

export const BUSINESS = {
  name: "Quick Ease Clean",
  email: "quickeaseclean@gmail.com",
  area: "Cape Town, Western Cape",
  tagline: "Quality today. A cleaner tomorrow.",
  motto: "Driven by Detail.",
} as const;

/** Social media pages shown in the footer. */
export const SOCIALS = [
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61595375120762" },
  { name: "Instagram", url: "https://www.instagram.com/quickeaseclean/?hl=en" },
  { name: "TikTok", url: "https://www.tiktok.com/@quick.ease.clean" },
] as const;

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  includes: string[];
  icon: typeof Car;
};

/** Detailing & valeting services only. Other cleaning lines are deliberately excluded from this site. */
export const SERVICES: Service[] = [
  {
    slug: "valet",
    name: "Valet",
    short: "A thorough inside-and-out clean that gets your car looking fresh again.",
    description:
      "Ideal for regular upkeep. We wash the exterior by hand and give the interior a careful clean so your car feels new every time you get in.",
    includes: ["Hand wash and dry", "Wheels and tyres cleaned", "Interior vacuum", "Dash, glass and trims wiped"],
    icon: Droplets,
  },
  {
    slug: "full-detail",
    name: "Full detailing",
    short: "A deep, top-to-bottom detail for a true showroom finish.",
    description:
      "Every edge, crevice and surface gets attention. Perfect before selling your car, after a long trip, or simply when it needs a proper reset.",
    includes: ["Deep interior clean", "Seats and carpets refreshed", "Paint decontamination", "Gloss finish and tyre dressing"],
    icon: Sparkles,
  },
  {
    slug: "headlight-restoration",
    name: "Headlight restoration",
    short: "Removes yellowing and haze so your headlights are clear and bright again.",
    description:
      "Cloudy headlights look tired and reduce how well you can see at night. We restore the clarity and protect the lens.",
    includes: ["Haze and yellowing removed", "Lens polished", "Protective finish applied"],
    icon: Lightbulb,
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic coatings",
    short: "Long-lasting protection that adds gloss and makes cleaning easier.",
    description:
      "A protective layer that bonds to your paint, adding deep gloss and making dirt and water slide off more easily.",
    includes: ["Paint prepared and cleaned", "Coating applied by hand", "Deep, glossy finish"],
    icon: ShieldCheck,
  },
  {
    slug: "paint-correction",
    name: "Paint correction",
    short: "Removes swirl marks and light scratches to bring back depth and shine.",
    description:
      "Machine polishing that takes out swirls, marks and dullness, bringing back the depth and reflection your paint had when it was new.",
    includes: ["Paint inspected", "Machine polishing", "Swirls and light scratches reduced"],
    icon: Car,
  },
  {
    slug: "sticker-removal",
    name: "Sticker removal",
    short: "Takes off old stickers and residue without harming your paint.",
    description:
      "Old decals, dealer stickers and leftover glue removed safely, leaving a clean, even finish.",
    includes: ["Stickers and decals lifted", "Glue residue removed", "Area cleaned and polished"],
    icon: Sticker,
  },
];

export const VEHICLE_TYPES = ["Hatchback", "Sedan", "SUV / Crossover", "Bakkie", "Van / MPV", "Other"] as const;

export type QuoteRequest = {
  name: string;
  email: string;
  phone?: string | undefined;
  service: string;
  vehicle: string;
  vehicleType: string;
  suburb?: string | undefined;
  message?: string | undefined;
};

/** Builds the email link that opens the visitor's mail app with their quote request filled in. */
export function buildQuoteMailto(q: QuoteRequest): string {
  const subject = `Quote request: ${q.service} – ${q.vehicle}`;
  const lines = [
    `Name: ${q.name}`,
    `Email: ${q.email}`,
    q.phone ? `Phone / WhatsApp: ${q.phone}` : null,
    `Service: ${q.service}`,
    `Vehicle: ${q.vehicle} (${q.vehicleType})`,
    q.suburb ? `Suburb: ${q.suburb}` : null,
    "",
    q.message ? `Details:\n${q.message}` : null,
  ].filter((l) => l !== null);
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
