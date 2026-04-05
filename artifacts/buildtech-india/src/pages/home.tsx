import { Link } from "wouter";
import { Phone, CheckCircle, Award, Users, Home as HomeIcon, Wrench, Paintbrush, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroImg from "@assets/IMG-20260404-WA0082_(2)_1775329211684.jpg";
import aboutImg1 from "@assets/IMG-20260404-WA0068_(3)_1775329211699.jpg";
import aboutImg2 from "@assets/IMG-20260404-WA0016_(3)_1775329211694.jpg";
import aboutImg3 from "@assets/IMG-20260404-WA0086_(2)_1775329211685.jpg";
import aboutImg4 from "@assets/IMG-20260404-WA0088_(3)_1775329211701.jpg";

import svcConstruction from "@assets/IMG-20260404-WA0091_(2)_1775329211713.jpg";
import svcRenovation from "@assets/IMG-20260404-WA0060_(3)_1775329211688.jpg";
import svcInterior from "@assets/IMG-20260404-WA0032_(2)_1775329211716.jpg";
import svcStructural from "@assets/IMG-20260404-WA0089_(3)_1775329211696.jpg";

import recentProject1 from "@assets/IMG-20260404-WA0036_(2)_1775329211676.jpg";
import recentProject2 from "@assets/IMG-20260404-WA0062_(2)_1775329211679.jpg";
import recentProject3 from "@assets/IMG-20260404-WA0041_(3)_1775329211692.jpg";
import recentProject4 from "@assets/IMG-20260404-WA0067_(3)_1775329211705.jpg";
import recentProject5 from "@assets/IMG-20260404-WA0077_(3)_1775329211707.jpg";
import recentProject6 from "@assets/IMG-20260404-WA0100_(2)_1775329211715.jpg";

const services = [
  { icon: HomeIcon, title: "Residential Construction", desc: "New homes, apartments, bungalows built to last.", image: svcConstruction },
  { icon: Wrench, title: "Renovation & Repair", desc: "Complete structural repairs and home renovation.", image: svcRenovation },
  { icon: Paintbrush, title: "Interior Finishing", desc: "Tiling, painting, false ceilings, woodwork.", image: svcInterior },
  { icon: ShieldCheck, title: "Structural Work", desc: "RCC, waterproofing, drainage and more.", image: svcStructural },
];

const stats = [
  { value: "30+", label: "Years of Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "1000+", label: "Happy Families" },
];

const recentProjects = [
  { title: "3BHK Apartment Renovation", category: "Renovation", image: recentProject1 },
  { title: "Modular Kitchen Cabinets", category: "Interior", image: recentProject2 },
  { title: "Kitchen Renovation", category: "Renovation", image: recentProject3 },
  { title: "Grey Kitchen Cabinets", category: "Interior", image: recentProject4 },
  { title: "Wall Tiling Work", category: "Tiling", image: recentProject5 },
  { title: "Metal Roof & Shed", category: "Construction", image: recentProject6 },
];

export default function Home() {
  return (
    <div>
      <section
        className="relative min-h-[60vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
        data-full-width
      >
        <img
          src={heroImg}
          alt="BUILDTECH INDIA - False ceiling with LED lighting"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-[rgba(10,37,64,0.65)] to-black/80" />

        <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto py-16 md:py-24">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-primary-foreground px-5 py-2.5 rounded-full mb-8 border border-white/20">
            <Award className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold tracking-wider uppercase text-white/90">30+ Years of Trusted Experience in Thane</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-[1.1] tracking-tight" style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
            We <span className="text-primary">Build</span> Your<br />
            Dream Into Reality
          </h1>

          <p className="text-base md:text-xl text-white/85 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}>
            BUILDTECH INDIA CONTRACTOR — Thane's most trusted local contractor. From foundations to finishing, we build with pride, precision, and care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="text-lg font-bold px-8 py-6 rounded-lg shadow-[0_4px_20px_rgba(197,69,12,0.5)] bg-primary hover:bg-primary/90"
              data-testid="button-call-now"
            >
              <a href="tel:9833717707">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: 98337 17707
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg font-bold px-8 py-6 rounded-lg border-white/30 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm"
              data-testid="button-get-quote"
            >
              <Link href="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-primary py-8 md:py-12" data-testid="section-stats" data-full-width>
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/80 font-medium uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-about-summary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">About Us</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Built on Trust,<br />Shaped by Experience
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                Led by <strong className="text-foreground">Sayyed Aslam</strong>, BUILDTECH INDIA CONTRACTOR has been serving the people of Thane for over 30 years. We are not just builders — we are your neighbors, committed to honest work and lasting results.
              </p>
              <ul className="space-y-3 mb-8">
                {["Licensed & experienced contractor in Thane", "Transparent pricing — no hidden costs", "Quality materials, on-time delivery", "Local team that understands local needs"].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="rounded-sm font-bold px-8" size="lg" data-testid="button-learn-more">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="rounded-sm overflow-hidden h-48">
                  <img src={aboutImg1} alt="Interior design work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-sm overflow-hidden h-32">
                  <img src={aboutImg2} alt="TV unit installation" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <div className="space-y-3 mt-6">
                <div className="rounded-sm overflow-hidden h-32">
                  <img src={aboutImg3} alt="False ceiling with chandelier" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-sm overflow-hidden h-48">
                  <img src={aboutImg4} alt="Roofing construction work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/40" data-testid="section-services-preview">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Services</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What We Build & Fix</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.title} className="bg-card border border-border rounded-sm overflow-hidden hover:border-primary/40 hover:shadow-md transition-all group" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="relative h-40 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-primary/90 w-9 h-9 rounded-sm flex items-center justify-center">
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground mb-2 text-lg">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="rounded-sm font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-all-services">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-recent-projects">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Work</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Recent Projects</h2>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex text-primary font-bold hover:bg-primary/10">
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {recentProjects.map((project) => (
              <Link key={project.title} href="/projects" className="group relative rounded-sm overflow-hidden h-48 md:h-64 block">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-white font-bold text-sm md:text-base mt-1">{project.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Button asChild variant="outline" className="rounded-sm font-bold border-primary text-primary">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        className="relative py-16 md:py-24 text-white overflow-hidden"
        data-testid="section-cta"
        data-full-width
      >
        <img
          src={aboutImg4}
          alt="Construction work"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-white/70 mb-10 text-lg max-w-xl mx-auto">
            Call us today or send a message. We respond quickly and provide free estimates for all work in Thane.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg font-bold px-8 py-6 rounded-sm bg-primary hover:bg-primary/90 shadow-lg" data-testid="button-call-cta">
              <a href="tel:9833717707">
                <Phone className="mr-2 h-5 w-5" />
                Call: 98337 17707
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg font-bold px-8 py-6 rounded-sm border-white/30 text-white hover:bg-white/10 bg-transparent" data-testid="button-contact-cta">
              <Link href="/contact">Send a Message</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
