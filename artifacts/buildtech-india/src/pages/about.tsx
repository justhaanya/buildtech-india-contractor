import { Link } from "wouter";
import { CheckCircle, Award, Phone, Users, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

import imgScaffolding from "@assets/IMG-20260404-WA0090_(2)_1775329211711.jpg";
import imgRoofing from "@assets/IMG-20260404-WA0088_(3)_1775329211701.jpg";
import imgTiling from "@assets/IMG-20260404-WA0077_(3)_1775329211707.jpg";
import imgInterior from "@assets/IMG-20260404-WA0068_(3)_1775329211699.jpg";
import imgCeiling from "@assets/IMG-20260404-WA0082_(2)_1775329211684.jpg";
import imgKitchen from "@assets/IMG-20260404-WA0060_(3)_1775329211688.jpg";

const values = [
  {
    icon: Shield,
    title: "Honest Work, Fair Pricing",
    desc: "No hidden costs, no surprises. We give you a clear estimate and stick to it.",
    image: imgTiling,
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We respect your time. Projects are completed as promised.",
    image: imgRoofing,
  },
  {
    icon: Award,
    title: "Quality Materials",
    desc: "We use only good-quality materials sourced from trusted suppliers in Thane.",
    image: imgKitchen,
  },
  {
    icon: Users,
    title: "Local Team",
    desc: "Our workers are local. They know the area, climate, and building standards of Mumbai.",
    image: imgScaffolding,
  },
];

export default function About() {
  return (
    <div>
      <section
        className="relative py-16 md:py-24 text-white overflow-hidden"
        data-testid="section-about-header"
      >
        <img
          src={imgCeiling}
          alt="Interior work by BUILDTECH INDIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="inline-block bg-primary/20 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">About Us</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">30+ Years of Building Trust</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto drop-shadow">
            Local roots, honest hands. Learn who we are and why Thane's residents trust us with their most important projects.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-owner-story">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Founder</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sayyed Aslam — Builder, Neighbor, Expert
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                Sayyed Aslam started BUILDTECH INDIA CONTRACTOR in Thane over 30 years ago with nothing but a toolbox, a few loyal workers, and an unshakeable belief in doing honest work.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                From small repairs in local chawls to multi-floor apartment renovations, he has been involved in every single project personally. He walks the site, checks the work, and makes sure every client is satisfied.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Based in Panchganga Road, Thane (W), we are not a company you call from an ad — we are your neighbors. Our clients recommend us to their children, and their children come back to us. That is the trust we have built over three decades.
              </p>
              <Button asChild size="lg" className="rounded-sm font-bold px-8" data-testid="button-contact-owner">
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Speak with Sayyed Aslam
                </a>
              </Button>
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-sm overflow-hidden h-44">
                  <img src={imgScaffolding} alt="Exterior construction work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-sm overflow-hidden h-44">
                  <img src={imgInterior} alt="Interior finishing work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <div className="relative pl-6 border-l-2 border-primary/40">
                <blockquote className="text-lg text-foreground/80 italic leading-relaxed">
                  "Every wall I build, every floor I tile — I do it as if it is my own home. That is my promise."
                </blockquote>
                <p className="mt-3 text-sm font-semibold text-primary tracking-wide">SAYYED ASLAM, FOUNDER</p>
              </div>
              <div className="flex items-center gap-8 flex-wrap">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-primary">30+</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Years</span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-foreground">500+</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Projects</span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-foreground">1000+</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Families</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/40" data-testid="section-values">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">How We Work</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card border border-border rounded-sm overflow-hidden hover:border-primary/40 hover:shadow-md transition-all group" data-testid={`card-value-${v.title.toLowerCase().replace(/[,\s]+/g, '-')}`}>
                <div className="relative h-36 overflow-hidden">
                  <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 bg-primary/90 w-9 h-9 rounded-sm flex items-center justify-center">
                    <v.icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative py-16 md:py-20 text-white overflow-hidden"
        data-testid="section-why-choose"
      >
        <img
          src={imgRoofing}
          alt="Construction work"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Why Thane Trusts Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10">
            {[
              "Licensed and experienced local contractor",
              "Owner Sayyed Aslam personally oversees every project",
              "Skilled local workers familiar with Mumbai's building norms",
              "Clear quotation with no surprise costs",
              "Free site visit before any commitment",
              "Completed projects speak for themselves",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3 text-white/90">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" className="rounded-sm font-bold px-8 bg-primary hover:bg-primary/90" data-testid="button-get-quote-about">
              <Link href="/contact">Get Your Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
