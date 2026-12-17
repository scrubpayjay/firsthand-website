import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";

export type LandingKind = "outdoor-living" | "artificial-turf" | "pergolas";
export type LandingService = {
  title: string;
  copy: string;
  photo?: string;
  photoAlt?: string;
  href?: string;
  confirmed: boolean;
};
// Previously held offerings and expanded coverage approved for publication December 16, 2026.
export const OUTDOOR_SERVICES: LandingService[] = [
  {
    title: "Custom Outdoor Living Spaces",
    copy: "A considered plan for the whole backyard. Bring hardscaping, entertaining areas, and landscape design together in one cohesive outdoor space.",
    photo: "outdoor-living-design-inspiration.webp",
    photoAlt: "Outdoor living design inspiration with a patio, pergola lounge, and outdoor cooking area",
    confirmed: true,
  },
  {
    title: "Paver Patios & Hardscaping",
    copy: "Create room to gather with paver patios, travertine, walkways, retaining walls, and decorative stonework.",
    photo: "hardscape-ryan-1.jpg",
    href: "/services/hardscape-installation",
    confirmed: true,
  },
  {
    title: "Pergolas & Covered Patios",
    href: "/pergolas",
    copy: "Custom pergolas, shade structures, covered patios, and comfortable outdoor seating.",
    photo: "outdoor-living-design-inspiration.webp",
    photoAlt: "Pergola and covered seating area in an outdoor living design concept",
    confirmed: true,
  },
  {
    title: "Outdoor Kitchens & Entertainment Areas",
    copy: "Built-in grilling stations, BBQ islands, countertops, cabinetry, and outdoor bar seating designed around the way you cook and entertain.",
    confirmed: true,
  },
  {
    title: "Fire & Water Features",
    copy: "Bring your gathering space together with fire pits, outdoor fireplaces, fountains, waterfalls, and decorative water features. Layout, materials, and utility requirements are defined for your property.",
    confirmed: true,
  },
  {
    title: "Landscape Design & Installation",
    copy: "Finish your space with tropical plantings, privacy hedges, decorative rock, mulch, sod, and a landscape plan tailored to your property.",
    photo: "landscape-ryan-2.jpg",
    href: "/services/landscape-design",
    confirmed: true,
  },
  {
    title: "Pool Decks & Outdoor Surrounds",
    copy: "Pool deck pavers, travertine surfaces, decorative borders, drainage, and surrounding landscaping.",
    confirmed: true,
  },
  {
    title: "Artificial Turf & Putting Greens",
    copy: "Combine residential and pet-friendly artificial turf, paver accents, and backyard putting greens with your wider outdoor living design.",
    href: "/artificial-turf",
    confirmed: true,
  },
  {
    title: "Outdoor & Landscape Lighting",
    copy: "Extend your outdoor space into the evening with pathway lighting, landscape accents, patio and pergola lighting, and smart lighting options.",
    confirmed: true,
  },
];
export const TURF_SERVICES: LandingService[] = [
  {
    title: "Residential Artificial Turf Installation",
    copy: "Professionally installed synthetic grass for front yards, backyards, side yards, and residential landscapes, with less traditional lawn upkeep.",
    confirmed: true,
  },
  {
    title: "Backyard Artificial Turf Installation",
    copy: "Make your backyard a clean, functional space for recreation, entertaining, and everyday outdoor living.",
    confirmed: true,
  },
  {
    title: "Pet-Friendly Artificial Turf Installation",
    copy: "Pet-specific turf options with appropriate drainage and installation techniques to support routine cleaning and everyday use.",
    confirmed: true,
  },
  {
    title: "Artificial Turf for Patios, Pool Areas & Pavers",
    copy: "Integrate synthetic turf around patios, pool decks, walkways, and between pavers for a considered landscape design.",
    confirmed: true,
  },
  {
    title: "Custom Backyard Putting Greens",
    copy: "A dedicated golf practice area with professionally prepared surfaces and finishing details.",
    confirmed: true,
  },
  {
    title: "Artificial Turf Replacement & Lawn Conversion",
    copy: "Replace existing grass or worn artificial turf. Removal, ground preparation, base installation, and finishing are part of the plan.",
    confirmed: true,
  },
];
export const TURF_FAQS = [
  {
    question: "How much does artificial turf installation cost in Orlando?",
    answer:
      "Pricing depends on square footage, turf selection, existing surface conditions, drainage requirements, and site preparation. Contact Firsthand for a customized estimate.",
  },
  {
    question: "How long does artificial turf last in Florida?",
    answer:
      "Quality artificial turf can last approximately 10–15 years or longer depending on the product, UV exposure, traffic, maintenance, and installation quality.",
  },
  {
    question: "Is artificial turf safe for dogs?",
    answer:
      "Pet-specific turf products are designed for use by dogs. Proper drainage and routine cleaning are important for hygiene and odor management.",
  },
  {
    question: "Does artificial turf get hot in Florida?",
    answer:
      "Yes. Artificial turf can become significantly hotter than natural grass in direct sunlight. Product selection, shade, and occasional cooling with water can help manage surface temperatures.",
  },
  {
    question: "Does artificial turf require maintenance?",
    answer:
      "Yes, but generally less than natural grass. Occasional rinsing, debris removal, brushing, and pet-waste cleanup help maintain its appearance.",
  },
];
export const OUTDOOR_FAQS = [
  {
    question: "Do you install pergolas and covered patios?",
    answer: "Yes. We offer pergolas, covered patios, and outdoor shade structures. We review your layout, materials, site conditions, and any applicable approvals when defining your project.",
  },
  {
    question: "Can you design an outdoor kitchen or entertainment area?",
    answer: "Yes. Outdoor kitchens, grilling islands, counters, and bar seating can be planned with your patio and landscape. Equipment choices and utility requirements are addressed in your project scope.",
  },
  {
    question: "Can you include fire features, water features, and lighting?",
    answer: "Yes. Fire pits, outdoor fireplaces, water features, and landscape lighting can be incorporated into an outdoor living project. The proposal identifies your selected features and installation requirements.",
  },
  {
    question: "Do you renovate pool decks and install putting greens?",
    answer: "Yes. We offer pool-deck pavers and surrounds, artificial turf, and backyard putting greens. Share your existing layout and goals so we can recommend a coordinated plan.",
  },

  {
    question: "Where do we start with a backyard transformation?",
    answer:
      "Start with a free estimate. Tell us how you want to use your space, your budget, and your timing. We review the property and define a design and installation scope before work begins.",
  },
  {
    question: "Can you combine a paver patio and new landscaping?",
    answer:
      "Yes. Paver patios, walkways, and landscape installation can be planned together for a cohesive outdoor space. Your estimate will identify the work included.",
  },
  {
    question: "How much does an outdoor living project cost?",
    answer:
      "Cost depends on the size of the space, materials, site preparation, access, drainage, and the agreed scope. Request a property-specific estimate to explore the options.",
  },
  {
    question: "Will my project need permits or HOA approval?",
    answer:
      "Requirements depend on your property and proposed work. Applicable permits, HOA approvals, and any specialist trade requirements should be confirmed in the project scope before installation begins.",
  },
];
export const TURF_INCLUSIONS = [
  "Existing grass and vegetation removal",
  "Excavation and ground preparation",
  "Base material installation and compaction",
  "Drainage preparation as needed",
  "Weed barrier installation when appropriate",
  "Premium artificial turf installation",
  "Turf cutting, seaming, and securing",
  "Infill application when required",
  "Final grooming, inspection, and cleanup",
];
export const LANDING_AREAS = [
  "Orlando",
  "Winter Park",
  "Windermere",
  "Bay Hill",
  "Lake Nona",
  "Dr. Phillips",
  "Winter Garden",
  "Horizon West",
  "College Park",
  "Baldwin Park",
  "Maitland",
  "Heathrow",
  "Montverde",
  "Clermont",
];
export function landingServices(kind: LandingKind) {
  const services = kind === "pergolas"
    ? OUTDOOR_SERVICES.filter((s) => s.title === "Pergolas & Covered Patios")
    : kind === "artificial-turf" ? TURF_SERVICES : OUTDOOR_SERVICES;
  return services.filter(
    (s) => s.confirmed,
  );
}
export function landingMetadata(kind: LandingKind): Metadata {
  const turf = kind === "artificial-turf";
  const title = kind === "pergolas" ? "Pergola Installation & Covered Patios in Orlando, FL" : turf
    ? "Artificial Turf Installation in Orlando, FL"
    : "Outdoor Living Design & Installation in Orlando, FL";
  const description = kind === "pergolas" ? "Custom pergolas, covered patios, and backyard shade in Orlando and Central Florida. Plan your layout, materials, and installation with Firsthand. Free estimates." : turf
    ? "Residential, backyard, and pet-friendly artificial turf installation in Orlando. Explore preparation, drainage, maintenance, and a free property-specific estimate."
    : "Custom outdoor living design and installation in Orlando. Explore pergolas, covered patios, outdoor kitchens, fire features, pavers, and landscaping. Free estimates.";
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${kind}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/${kind}`,
      images: [
        {
          url: kind === "pergolas" ? `${SITE_URL}/photos/outdoor-living-design-inspiration.webp` : `${SITE_URL}/photos/${turf ? "lawn-landscape-card-1.jpg" : "hardscape-ryan-1.jpg"}`,
          alt: kind === "pergolas" ? "Pergola and patio design inspiration" : turf
            ? "Firsthand landscape project; natural lawn shown"
            : "Firsthand paver patio project",
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
