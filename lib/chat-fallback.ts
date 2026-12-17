import { LANDING_AREAS } from "@/lib/landing-pages";
import { NAP } from "@/lib/site-config";

// Published-information replies keep chat useful when the AI provider is offline.
// Never infer prices, booking availability, specialty scope, or new service areas.
export function chatFallbackReply(question: string): string {
  const text = question.toLowerCase();
  const next = ` Use “Request an estimate” below to send your project details, or call ${NAP.phone}.`;
  if (/\b(price|prices|pricing|cost|costs|quote|estimate|charge|budget)\b/.test(text)) {
    return "Pricing depends on your property size, existing conditions, materials, and installation needs. The team can prepare a customized estimate after reviewing your project." + next;
  }
  if (/\b(pergolas?|kitchens?|fire\s?pits?|putting greens?|covered patios?|pool decks?|lighting|water features?)\b/.test(text)) {
    return "Yes. Firsthand offers pergolas and covered patios, outdoor kitchens, fire and water features, pool-deck surrounds, outdoor lighting, and backyard putting greens. The team will review your property and define the features and installation requirements in your proposal." + next;
  }
  if (/\b(turf|synthetic|artificial grass)\b/.test(text)) {
    if (/\b(hot|heat|temperature)\b/.test(text)) return "Artificial turf can get significantly hotter than natural grass in direct sunlight. Shade, product selection, and occasional cooling with water can help manage surface temperatures." + next;
    if (/\b(dog|dogs|pet|pets)\b/.test(text)) return "Pet-specific turf options are available. Proper drainage, routine cleaning, and prompt pet-waste removal are important for hygiene and odor management." + next;
    return "Firsthand offers residential artificial turf installation, backyard and pet-friendly turf, paver accents, and lawn conversion. The team can review drainage, ground preparation, and turf options for your property." + next;
  }
  if (/\b(area|areas|serve|service area|location|orlando|winter park|windermere|bay hill|lake nona|zip)\b/.test(text)) return `Our turf and outdoor living services cover ${LANDING_AREAS.join(", ")}. The team will confirm availability for your address before scheduling.` + next;
  if (/\b(sod|grass)\b/.test(text)) return "Firsthand installs sod, with grass selection based on your property's sunlight, irrigation, and growing conditions. The team can help assess your yard." + next;
  if (/\b(patio|paver|outdoor|hardscape|backyard)\b/.test(text)) return "Firsthand can help plan backyard transformations, paver patios, and landscape design and installation around how you want to use your space." + next;
  if (/\b(book|schedule|appointment|when|start)\b/.test(text)) return "The team can confirm scheduling after reviewing your project. Sending an estimate request does not book an appointment." + next;
  return "I can help with our published service information: artificial turf, outdoor living, lawn care, sod, irrigation, landscaping, and hardscaping. For project-specific advice, pricing, or availability, the Firsthand team can help." + next;
}
