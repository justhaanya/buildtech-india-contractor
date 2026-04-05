import { Link } from "wouter";
import { Home, Wrench, Paintbrush, Layers, Droplets, Zap, HardHat, Settings, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const imgConstruction = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80";
const imgRenovation = "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80";
const imgTiling = "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80";
const imgPainting = "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80";
const imgWaterproofing = "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=800&q=80";
const imgPlumbing = "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80";
const imgElectrical = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80";
const imgCeiling = "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80";

const services = [
  {
    icon: Home,
    title: "New Construction",
    subtitle: "Residential & Commercial",
    desc: "We handle complete construction of new homes, bungalows, and commercial buildings from foundation to roof. Our team manages every phase — design, structure, finishing.",
    points: ["RCC framing & structure", "Brick masonry", "Plastering & flooring", "Roof slab work"],
    image: imgConstruction,
  },
  {
    icon: Wrench,
    title: "Renovation & Repair",
    subtitle: "Full Home Overhauls",
    desc: "Transform your existing home with our comprehensive renovation services. From old flats that need a refresh to major structural repairs — we handle it all.",
    points: ["Kitchen & bathroom renovation", "Structural repairs", "Floor re-tiling", "Wall crack repair"],
    image: imgRenovation,
  },
  {
    icon: Layers,
    title: "Tiling & Flooring",
    subtitle: "Expert Tilers",
    desc: "Precision tile laying for kitchens, bathrooms, living rooms, and exteriors. We work with ceramic, vitrified, marble, and mosaic tiles.",
    points: ["Kitchen tiles", "Bathroom tiles", "Living room flooring", "Outdoor tiling"],
    image: imgTiling,
  },
  {
    icon: Paintbrush,
    title: "Painting & Finishing",
    subtitle: "Interior & Exterior",
    desc: "Professional painting services using quality paints. We prepare surfaces properly for a long-lasting, clean finish inside and outside your home.",
    points: ["Interior wall painting", "Exterior painting", "Texture finishes", "Waterproof coating"],
    image: imgPainting,
  },
  {
    icon: Droplets,
    title: "Waterproofing",
    subtitle: "Terrace & Bathroom Leaks",
    desc: "Stop leaks permanently. We specialize in waterproofing for terraces, bathrooms, sunken slabs, and basements.",
    points: ["Terrace waterproofing", "Bathroom leakage", "Sunken slab repair", "Foundation dampness"],
    image: imgWaterproofing,
  },
  {
    icon: Settings,
    title: "Plumbing & Sanitary",
    subtitle: "Complete Plumbing Solutions",
    desc: "Full plumbing installations and repairs — from new pipelines in a fresh build to fixing old plumbing in existing homes.",
    points: ["New pipe installation", "Drain repair", "Sanitary fittings", "Water tank work"],
    image: imgPlumbing,
  },
  {
    icon: Zap,
    title: "Electrical & Wiring",
    subtitle: "Safe & Certified",
    desc: "Complete home wiring, distribution boards, and light point work done by experienced certified electricians.",
    points: ["Full home wiring", "Distribution boards", "Light & fan points", "Switch & socket work"],
    image: imgElectrical,
  },
  {
    icon: HardHat,
    title: "False Ceiling & Woodwork",
    subtitle: "Interior Finishing",
    desc: "Stylish false ceiling designs and custom woodwork — wardrobes, kitchen cabinets, and doors that add character to your home.",
    points: ["Gypsum false ceilings", "PVC ceilings", "Wardrobes & cabinets", "Door & window frames"],
    image: imgCeiling,
  },
];

export default function Services() {
  return (
    <div>
      <section
        className="py-16 md:py-24 text-white relative"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-services-header"
        data-full-width
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Our Services</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">What We Build & Fix</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From the foundation to the last coat of paint — we are your complete construction partner in Thane.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-services-grid">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all group"
                data-testid={`card-service-${service.title.toLowerCase().replace(/[&\s]+/g, '-')}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div className="bg-primary w-10 h-10 rounded-lg flex items-center justify-center">
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white leading-tight">{service.title}</h3>
                      <span className="text-xs text-white/80 font-medium">{service.subtitle}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{service.desc}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/40" data-testid="section-process">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">How It Works</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Simple Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Contact Us", desc: "Call or message us to tell us about your project." },
              { step: "02", title: "Site Visit", desc: "We visit your site and assess the work required — free of charge." },
              { step: "03", title: "Clear Quote", desc: "We give you a clear, written cost estimate with no hidden charges." },
              { step: "04", title: "We Build", desc: "Our team starts work on time and keeps you updated throughout." },
            ].map((step) => (
              <div key={step.step} className="text-center" data-testid={`step-${step.step}`}>
                <div className="text-5xl font-bold text-primary/20 mb-3">{step.step}</div>
                <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-16 md:py-20 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-services-cta"
        data-full-width
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Quote for Any of These Services?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Call us directly or fill out the contact form. We'll get back to you with a free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg font-bold px-8 py-6 rounded-lg bg-primary hover:bg-primary/90" data-testid="button-call-services">
              <a href="tel:9833717707">
                <Phone className="mr-2 h-5 w-5" />
                Call: 98337 17707
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg font-bold px-8 py-6 rounded-lg border-white/30 text-white hover:bg-white/10 bg-transparent" data-testid="button-quote-services">
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
