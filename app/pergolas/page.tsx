import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone, Sun } from "lucide-react";
import { EstimateForm, LandingLink, LandingSticky } from "@/components/landing-interactions";
import { LANDING_AREAS, landingMetadata } from "@/lib/landing-pages";
import { NAP, SITE_NAME, SITE_URL } from "@/lib/site-config";
import "@/app/landing.css";

export const metadata = landingMetadata("pergolas");

const faqs = [
  { question: "Do you install pergolas and covered patios in Orlando?", answer: "Yes. Firsthand offers pergolas and covered patios throughout Orlando and the surrounding Central Florida communities listed below. We review your property, goals, and site conditions before preparing your project scope." },
  { question: "What is the difference between a pergola and a covered patio?", answer: "A pergola typically uses an open or slatted overhead design to define a gathering space and provide partial shade. A covered patio uses a roofed design for more complete overhead coverage. We can discuss which approach suits your property and how you want to use the space." },
  { question: "What materials and design details can we discuss?", answer: "We can review wood and aluminum pergola options, shade needs, proportions, privacy, finishes, and how the structure fits your home. The proposal identifies the selected materials and installation details." },
  { question: "How much does pergola installation cost?", answer: "Cost depends on dimensions, materials, site preparation, attachments or foundations, and the agreed scope. Request a free property-specific estimate rather than relying on a generic price range." },
  { question: "Can a pergola be combined with a patio, outdoor kitchen, or lighting?", answer: "Yes. We can coordinate your pergola or covered patio with pavers, landscaping, an outdoor kitchen, and lighting. Your proposal defines the features and work included." },
  { question: "Will my project need permits or HOA approval?", answer: "Requirements depend on your property, the design, and the proposed work. Applicable approvals, specialist trade requirements, and responsibilities are reviewed as part of defining the project scope." },
  { question: "How long does installation take?", answer: "Timing depends on design, materials, site preparation, approvals, and weather. The team confirms a project schedule after reviewing the scope and availability." },
];
const options = [
  ["Custom Pergolas", "Give your backyard a defined place to relax and gather. Plan the footprint, materials, overhead shade, and finishes around your home and outdoor routine."],
  ["Covered Patios", "Create a comfortable outdoor gathering area with a covered patio suited to your property. Discuss overhead coverage, seating, circulation, and the connection to your home."],
  ["A Complete Outdoor Setting", "Bring the structure, patio surface, planting, cooking space, and lighting together. A coordinated plan helps each feature work with the rest of your backyard."],
];

export default function PergolasPage() {
  const kind = "pergolas" as const;
  const url = `${SITE_URL}/pergolas`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "LocalBusiness", "@id": `${SITE_URL}/#business`, name: SITE_NAME, url: SITE_URL, telephone: NAP.phoneTel,
      address: { "@type": "PostalAddress", streetAddress: NAP.street, addressLocality: NAP.city, addressRegion: NAP.state, postalCode: NAP.zip, addressCountry: "US" } },
    { "@type": "Service", "@id": `${url}#service`, name: "Pergola Installation & Covered Patios", url, provider: { "@id": `${SITE_URL}/#business` }, areaServed: LANDING_AREAS.map(name => ({ "@type": "Place", name })) },
    { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Outdoor Living", item: `${SITE_URL}/outdoor-living` },
      { "@type": "ListItem", position: 3, name: "Pergolas & Covered Patios", item: url },
    ] },
  ] };
  return (
    <article className="landing-page landing-outdoor landing-pergolas">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
      <section className="landing-hero">
        <div className="landing-hero-photo"><Image src="/photos/outdoor-living-design-inspiration.webp" alt="Pergola lounge and patio in an outdoor living design concept" fill priority quality={75} sizes="100vw" className="object-cover" /></div>
        <div className="landing-hero-shade" />
        <div className="container-wide landing-hero-content">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/outdoor-living">Outdoor Living</Link><span aria-hidden="true">/</span><span aria-current="page">Pergolas</span></nav>
          <div className="landing-hero-grid"><div>
            <p className="landing-eyebrow">FIRSTHAND LAWN AND LANDSCAPE · CENTRAL FLORIDA</p>
            <h1>Pergola Installation &amp; Covered Patios <em>in Orlando, FL</em></h1>
            <p className="landing-hero-subtitle">A little shade. A whole new way to enjoy your backyard.</p>
            <p className="landing-hero-description">Create a space for outdoor dining, quiet afternoons, and time with friends. Firsthand plans and installs custom pergolas and covered patios around your home, property, and the way you live outdoors.</p>
            <div className="landing-hero-actions"><LandingLink kind={kind} href="#estimate" placement="hero" className="cta-pill landing-primary">Get Your Free Pergola Estimate <ArrowRight size={18} /></LandingLink><LandingLink kind={kind} href={`tel:${NAP.phoneTel}`} placement="hero" className="landing-call"><Phone size={21} />Call {NAP.phone}</LandingLink></div>
            <div className="landing-hero-details"><span><Check size={15} />Property-specific design</span><span><Check size={15} />Coordinated installation</span></div>
          </div><a className="landing-photo-note" href="#design"><span>DESIGN INSPIRATION</span><strong>Make room to stay a little longer.</strong><span>Pergolas · Shade · Outdoor living</span></a></div>
        </div>
      </section>
      <section className="landing-section container-wide" id="design">
        <div className="landing-heading"><p className="landing-eyebrow">SHADE THAT SUITS YOUR SPACE</p><h2>Pergolas and covered patios designed around you.</h2><p>Start with where you want to sit, dine, and gather. Then consider the sunlight, layout, materials, and surrounding landscape.</p></div>
        <div className="landing-service-grid">{options.map(([title, copy], i) => <div className="landing-service-card" key={title}><div className="landing-service-number"><span>0{i + 1}</span><Sun /></div><div className="landing-service-copy"><h3>{title}</h3><p>{copy}</p><LandingLink kind={kind} href="#estimate" placement={`option_${i}`} className="landing-text-link">Discuss your project <ArrowRight size={16} /></LandingLink></div></div>)}</div>
      </section>
      <section className="landing-section container-wide">
        <figure className="landing-turf-concept"><Image src="/photos/outdoor-living-design-inspiration.webp" alt="Design inspiration showing a timber pergola over comfortable patio seating" width={1672} height={941} sizes="(min-width:1280px) 1216px,100vw" quality={75} className="w-full h-auto" /><figcaption>Design inspiration. Your layout, materials, and finished appearance are defined for your property.</figcaption></figure>
      </section>
      <section className="landing-process"><div className="container-wide landing-section"><div className="landing-heading"><p className="landing-eyebrow">FROM IDEA TO OUTDOOR ROOM</p><h2>Your pergola project, step by step.</h2></div><div className="landing-process-grid">{[
        ["Share your vision", "Tell us how you want to use the space, your budget, and your preferred timing."],
        ["Review the property", "Consider sunlight, dimensions, access, the existing patio, and surrounding landscaping."],
        ["Define the scope", "Agree on materials, design details, installation responsibilities, pricing, and applicable approvals."],
        ["Install and walk through", "Coordinate the agreed installation and review the finished space and care guidance together."],
      ].map(([title, copy], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section>
      <section className="landing-areas"><div className="container-wide landing-section"><div className="landing-heading"><p className="landing-eyebrow">LOCAL HOMES. OUTDOOR POSSIBILITIES.</p><h2>Pergola installation across Greater Orlando.</h2><p>Share your ZIP code so we can review your property and scheduling.</p></div><div className="landing-area-list">{LANDING_AREAS.map(name => <span key={name}><MapPin size={16} />{name}</span>)}</div></div></section>
      <section className="landing-section container-wide landing-faq"><div className="landing-heading"><p className="landing-eyebrow">BEFORE YOU BUILD</p><h2>Your pergola and covered-patio questions, answered.</h2></div><div>{faqs.map(f => <details key={f.question}><summary>{f.question}<span aria-hidden="true">+</span></summary><p>{f.answer}</p></details>)}</div></section>
      <section className="landing-estimate" id="estimate"><div className="container-wide landing-section landing-estimate-grid"><div><p className="landing-eyebrow">LET’S PLAN YOUR SHADE</p><h2>Request your free pergola estimate.</h2><p>Tell us about your backyard, the shade you want, and how you plan to use your space. We’ll follow up to discuss the property and next steps.</p><LandingLink kind={kind} href={`tel:${NAP.phoneTel}`} placement="estimate_section" className="landing-estimate-phone"><Phone size={23} /><span>Prefer a conversation?<strong>Call {NAP.phone}</strong></span></LandingLink><div className="landing-estimate-related"><span>Plan the whole backyard</span><Link href="/outdoor-living">Outdoor living design &amp; installation <ArrowRight size={17} /></Link><Link href="/services/hardscape-installation">Paver patios &amp; hardscaping <ArrowRight size={17} /></Link></div></div><div className="landing-form-card"><h3>Get Your Free Pergola Estimate</h3><p>No obligation. A plan for your property.</p><EstimateForm kind={kind} /></div></div></section>
      <LandingSticky kind={kind} />
    </article>
  );
}
