import { Link } from "wouter";
import { Home, Wrench, Paintbrush, Layers, Droplets, Zap, HardHat, Settings, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cardHover, fadeIn, fadeInUp, hoverLift, stagger } from "@/lib/motion-presets";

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
    <motion.div variants={stagger(0.1)} initial="hidden" animate="visible">
      <motion.section
        className="py-16 md:py-24 text-white relative"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-services-header"
        data-full-width
        variants={fadeIn}
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Our Services</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">What We Build & Fix</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From the foundation to the last coat of paint — we are your complete construction partner in Thane.
          </p>
        </div>
      </motion.section>

      <motion.section
        className="py-20 md:py-28 bg-background"
        data-testid="section-services-grid"
        variants={fadeInUp}
        custom={0.1}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                className="glass-card overflow-hidden rounded-2xl transition-all duration-300 group group-hover:-translate-y-2 group-hover:scale-[1.02]"
                data-testid={`card-service-${service.title.toLowerCase().replace(/[&\s]+/g, '-')}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.05 * i }}
                {...cardHover}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ filter: "brightness(1.05) contrast(1.1)" }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.92)] via-[rgba(0,0,0,0.7)] to-[rgba(0,0,0,0.35)]" />
                  <div className="absolute bottom-4 left-4 right-4 flex min-w-0 items-center gap-3 bg-black/40 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_18px_40px_-22px_rgba(0,0,0,0.9)]">
                    <div className="bg-white/15 backdrop-blur-[10px] w-11 h-11 rounded-full flex items-center justify-center shadow-lg shadow-black/30">
                      <service.icon className="h-5 w-5 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-base md:text-xl text-white leading-tight drop-shadow-[0_8px_22px_rgba(0,0,0,0.7)]">
                        {service.title}
                      </h3>
                      <span className="text-[13px] text-white/95 font-semibold tracking-wide drop-shadow-[0_8px_22px_rgba(0,0,0,0.7)]">
                        {service.subtitle}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5 md:p-8 space-y-3 transition-transform duration-300">
                  <p className="text-gray-300 mb-3 leading-[1.6] text-sm md:text-base">{service.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-gray-200">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-20 bg-muted/40"
        data-testid="section-process"
        variants={fadeInUp}
        custom={0.1}
        viewport={{ once: true, amount: 0.2 }}
      >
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
            ].map((step, i) => (
              <motion.div key={step.step} className="text-center" data-testid={`step-${step.step}`} variants={fadeInUp} custom={0.12 + i * 0.06}>
                <div className="text-5xl font-bold text-primary/20 mb-3">{step.step}</div>
                <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-20 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-services-cta"
        data-full-width
        variants={fadeInUp}
        custom={0.1}
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Quote for Any of These Services?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Call us directly or fill out the contact form. We'll get back to you with a free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div {...hoverLift}>
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-9 py-4 md:py-6 rounded-xl bg-primary hover:bg-primary/90 shadow-[0_12px_32px_-12px_rgba(249,115,22,0.7)] hover:shadow-[0_18px_42px_-12px_rgba(249,115,22,0.85)]"
                data-testid="button-call-services"
              >
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 98337 17707
                </a>
              </Button>
            </motion.div>
            <motion.div {...hoverLift}>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-9 py-4 md:py-6 rounded-xl border-white/30 text-white hover:bg-white/10 bg-transparent shadow-[0_12px_32px_-14px_rgba(0,0,0,0.35)]"
                data-testid="button-quote-services"
              >
                <Link href="/contact">Get a Free Quote</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

