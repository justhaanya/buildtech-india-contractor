import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const categories = ["All", "Construction", "Renovation", "Tiling", "Painting", "Interior"];

const projects = [
  {
    id: 1,
    title: "3BHK Apartment Renovation",
    location: "Thane West",
    category: "Renovation",
    year: "2023",
    desc: "Complete renovation of a 3BHK flat including new tiling, false ceiling, kitchen and bathroom work.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
  },
  {
    id: 2,
    title: "New Residential Building",
    location: "Panchganga Road, Thane",
    category: "Construction",
    year: "2023",
    desc: "Ground+3 residential building with RCC structure, plastering and complete finishing.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
  },
  {
    id: 3,
    title: "Modular Kitchen Tiling",
    location: "Vartak Nagar, Thane",
    category: "Tiling",
    year: "2024",
    desc: "Premium vitrified tile work for modern kitchen with dado tiling and anti-skid flooring.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
  },
  {
    id: 4,
    title: "Office Space Renovation",
    location: "Ghodbunder Road, Thane",
    category: "Renovation",
    year: "2024",
    desc: "Complete commercial office renovation including gypsum false ceiling, flooring and painting.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    id: 5,
    title: "Exterior House Painting",
    location: "Majiwada, Thane",
    category: "Painting",
    year: "2023",
    desc: "Full exterior painting with weather-resistant coat, including surface preparation and two coats of premium paint.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80",
  },
  {
    id: 6,
    title: "Bathroom Waterproofing & Tiling",
    location: "Naupada, Thane",
    category: "Tiling",
    year: "2024",
    desc: "Complete bathroom renovation with waterproofing, new tiles and sanitary fittings.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80",
  },
  {
    id: 7,
    title: "False Ceiling & Interior Work",
    location: "Hiranandani Estate, Thane",
    category: "Interior",
    year: "2024",
    desc: "Gypsum false ceiling with LED light design, wall texture and interior painting.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
  {
    id: 8,
    title: "Residential Complex Construction",
    location: "Thane West",
    category: "Construction",
    year: "2022",
    desc: "Multi-floor residential complex from foundation to completion — 24 flats, RCC structure.",
    image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=600&q=80",
  },
  {
    id: 9,
    title: "Full Flat Interior Finishing",
    location: "Kolshet Road, Thane",
    category: "Interior",
    year: "2023",
    desc: "Complete interior work for a new 2BHK including wardrobes, tiling, painting and electrical.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section
        className="py-16 md:py-24 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-projects-header"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Our Work</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects We've Completed</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Over 500 projects across Thane. Each one built with care, completed on time, and backed by our word.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-background" data-testid="section-gallery">
        <div className="container mx-auto px-4 md:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-10" data-testid="filter-categories">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-sm text-sm font-bold border transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
                data-testid={`filter-btn-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="bg-card border border-border rounded-sm overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all group"
                data-testid={`card-project-${project.id}`}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-sm">
                    {project.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-sm">
                    {project.year}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground text-lg mb-1">{project.title}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{project.location}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              No projects found in this category.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 md:py-20 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-projects-cta"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to See More of Our Work?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Call us and we'll show you more photos and projects similar to what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg font-bold px-8 py-6 rounded-sm bg-primary hover:bg-primary/90" data-testid="button-call-projects">
              <a href="tel:9833717707">
                <Phone className="mr-2 h-5 w-5" />
                Call: 98337 17707
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg font-bold px-8 py-6 rounded-sm border-white/30 text-white hover:bg-white/10 bg-transparent" data-testid="button-quote-projects">
              <Link href="/contact">Request a Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
