import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { cardHover, fadeIn, fadeInUp, hoverLift, stagger } from "@/lib/motion-presets";

import imgApartmentRenovation from "@assets/IMG-20260404-WA0036_(2)_1775329211676.jpg";
import imgKitchenCabinetsUpper from "@assets/IMG-20260404-WA0062_(2)_1775329211679.jpg";
import imgConstructionSite from "@assets/IMG-20260404-WA0078_(2)_1775329211681.jpg";
import imgFalseCeilingLED from "@assets/IMG-20260404-WA0082_(2)_1775329211684.jpg";
import imgFalseCeilingChandelier from "@assets/IMG-20260404-WA0086_(2)_1775329211685.jpg";
import imgModernKitchenCounter from "@assets/IMG-20260404-WA0060_(3)_1775329211688.jpg";
import imgPlumbingDrainage from "@assets/IMG-20260404-WA0073_(3)_1775329211690.jpg";
import imgPinkKitchen from "@assets/IMG-20260404-WA0041_(3)_1775329211692.jpg";
import imgTVUnit from "@assets/IMG-20260404-WA0016_(3)_1775329211694.jpg";
import imgRoofingBlue from "@assets/IMG-20260404-WA0089_(3)_1775329211696.jpg";
import imgChevronInterior from "@assets/IMG-20260404-WA0068_(3)_1775329211699.jpg";
import imgRoofingWorkers from "@assets/IMG-20260404-WA0088_(3)_1775329211701.jpg";
import imgKitchenCounterTiling from "@assets/IMG-20260404-WA0054_(3)_1775329211703.jpg";
import imgGreyKitchenCabinets from "@assets/IMG-20260404-WA0067_(3)_1775329211705.jpg";
import imgWallTiling from "@assets/IMG-20260404-WA0077_(3)_1775329211707.jpg";
import imgExteriorScaffolding from "@assets/IMG-20260404-WA0090_(2)_1775329211711.jpg";
import imgBuildingScaffolding from "@assets/IMG-20260404-WA0091_(2)_1775329211713.jpg";
import imgMetalRoofing from "@assets/IMG-20260404-WA0100_(2)_1775329211715.jpg";
import imgBlueLEDCeiling from "@assets/IMG-20260404-WA0032_(2)_1775329211716.jpg";

const categories = ["All", "Construction", "Renovation", "Tiling", "Painting", "Interior"];

const projects = [
  { id: 1, title: "3BHK Apartment Renovation", location: "Vikhroli", category: "Renovation", desc: "Complete renovation of a 3BHK flat including AC installation, window upgrades, accent walls and modern finishing.", image: imgApartmentRenovation },
  { id: 2, title: "Residential Building Construction", location: "Ghatkopar", category: "Construction", desc: "Multi-floor residential building construction with scaffolding, structural work, and exterior finishing.", image: imgBuildingScaffolding },
  { id: 3, title: "Kitchen Counter & Tiling Work", location: "Mulund", category: "Tiling", desc: "Premium marble countertop installation with precision tiling work for modern kitchen setup.", image: imgKitchenCounterTiling },
  { id: 4, title: "Living Room Interior Design", location: "Mumbra", category: "Interior", desc: "Modern living room with chevron partition wall, designer false ceiling with LED profile lighting and spot lights.", image: imgChevronInterior },
  { id: 5, title: "Exterior Painting & Scaffolding", location: "Bhandup", category: "Painting", desc: "Full exterior painting with proper scaffolding, surface preparation and multi-coat weather-resistant paint.", image: imgExteriorScaffolding },
  { id: 6, title: "Bathroom & Wall Tiling", location: "Kurla", category: "Tiling", desc: "Expert wall tiling work with precision cutting and leveling for a clean, durable finish.", image: imgWallTiling },
  { id: 7, title: "False Ceiling with LED Cove Lighting", location: "Vikhroli East", category: "Interior", desc: "Designer false ceiling with warm LED cove lighting, modern chandelier and recessed spot lights.", image: imgFalseCeilingLED },
  { id: 8, title: "Roofing & Sheet Metal Work", location: "Ghatkopar West", category: "Construction", desc: "Blue corrugated sheet roofing installation on steel framework for terrace and top-floor coverage.", image: imgRoofingBlue },
  { id: 9, title: "TV Unit & Wall Panel Installation", location: "Mulund West", category: "Interior", desc: "Custom marble-finish TV unit with backlit LED panel, storage drawers and modern design.", image: imgTVUnit },
  { id: 10, title: "Modular Kitchen Upper Cabinets", location: "Mumbra (Kausa)", category: "Interior", desc: "Premium modular kitchen upper cabinet installation with frosted glass panels and integrated lighting.", image: imgKitchenCabinetsUpper },
  { id: 11, title: "Modern Kitchen Countertop", location: "Bhandup West", category: "Renovation", desc: "Complete modular kitchen with quartz countertop, under-cabinet LED lighting and premium finish cabinetry.", image: imgModernKitchenCounter },
  { id: 12, title: "Kitchen Renovation - Rose Gold", location: "Kurla East", category: "Renovation", desc: "Full kitchen renovation with rose-gold cabinets, designer backsplash tiles, chimney and gas stove setup.", image: imgPinkKitchen },
  { id: 13, title: "Grey Kitchen Cabinet Installation", location: "Vikhroli Parksite", category: "Interior", desc: "Sleek grey modular kitchen cabinets with chrome handles, soft-close drawers and tiled backsplash.", image: imgGreyKitchenCabinets },
  { id: 14, title: "Structural Roofing Framework", location: "Ghatkopar East", category: "Construction", desc: "Steel framework and corrugated sheet roofing installation for terrace protection and waterproofing.", image: imgRoofingWorkers },
  { id: 15, title: "Metal Roof & Shed Construction", location: "Mulund Colony", category: "Construction", desc: "Complete metal roofing and shed structure with steel beams, railing work and sheet installation.", image: imgMetalRoofing },
  { id: 16, title: "Building Renovation & Plastering", location: "Mumbra Station", category: "Renovation", desc: "Full building renovation including wall plastering, ceiling repair and surface preparation for finishing.", image: imgConstructionSite },
  { id: 17, title: "Plumbing & Drainage Work", location: "Bhandup Village", category: "Construction", desc: "External plumbing and drainage pipeline installation with proper slope and waterproofing.", image: imgPlumbingDrainage },
  { id: 18, title: "False Ceiling with Blue LED Design", location: "Kurla West", category: "Interior", desc: "Modern false ceiling design with blue LED strip lighting, designer ceiling fans and recessed lights.", image: imgBlueLEDCeiling },
  { id: 19, title: "Chandelier & Ceiling Light Installation", location: "Vikhroli West", category: "Interior", desc: "Premium false ceiling with warm cove lighting, designer chandelier and elegant LED accents.", image: imgFalseCeilingChandelier },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <motion.div variants={stagger(0.1)} initial="hidden" animate="visible">
      <motion.section
        className="py-16 md:py-24 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-projects-header"
        data-full-width
        variants={fadeIn}
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Our Work</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects We've Completed</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Over 500 projects delivered with care, completed on time, and backed by our word.
          </p>
        </div>
      </motion.section>

      <motion.section
        className="py-20 md:py-28 bg-background"
        data-testid="section-gallery"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap gap-3 justify-center mb-10" data-testid="filter-categories">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-lg text-sm font-bold border transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
                data-testid={`filter-btn-${cat.toLowerCase()}`}
                {...hoverLift}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                className="glass-card overflow-hidden transition-all group rounded-2xl border border-border/50 hover:-translate-y-2 hover:scale-[1.02]"
                data-testid={`card-project-${project.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.04 * i }}
                {...cardHover}
              >
                <div className="relative rounded-t-2xl overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 md:h-[250px] object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: "cover", filter: "brightness(1.05) contrast(1.05)" }}
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[rgba(0,0,0,0.9)] via-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0.2)]"></div>
                  <span className="absolute top-3 right-3 z-20 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-foreground text-lg font-bold">{project.title}</h3>
                  <p className="text-primary text-sm font-semibold">{project.location}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              No projects found in this category.
            </div>
          )}
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-20 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-projects-cta"
        data-full-width
        variants={fadeInUp}
        custom={0.1}
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to See More of Our Work?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Call us and we'll show you more photos and projects similar to what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div {...hoverLift}>
              <Button asChild size="lg" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-6 rounded-lg bg-primary hover:bg-primary/90" data-testid="button-call-projects">
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 98337 17707
                </a>
              </Button>
            </motion.div>
            <motion.div {...hoverLift}>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-6 rounded-lg border-white/30 text-white hover:bg-white/10 bg-transparent" data-testid="button-quote-projects">
                <Link href="/contact">Request a Quote</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

