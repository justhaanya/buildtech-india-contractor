import { Link } from "wouter";
import { CheckCircle, Phone, Shield, Clock, Award, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import headerImg from "@assets/IMG-20260404-WA0088_(3)_1775329211701.jpg";
import founderImg1 from "@assets/IMG-20260404-WA0091_(2)_1775329211713.jpg";
import founderImg2 from "@assets/IMG-20260404-WA0016_(3)_1775329211694.jpg";
import founderImg3 from "@assets/IMG-20260404-WA0062_(2)_1775329211679.jpg";
import ctaImg from "@assets/IMG-20260404-WA0089_(3)_1775329211696.jpg";

const values = [
  {
    icon: Shield,
    title: "Honest Work, Fair Pricing",
    desc: "No hidden costs, no surprises. We give you a clear estimate and stick to it.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We respect your time. Projects are completed as promised.",
  },
  {
    icon: Award,
    title: "Quality Materials",
    desc: "We use only good-quality materials sourced from trusted suppliers in Thane.",
  },
  {
    icon: Users,
    title: "Local Team",
    desc: "Our workers are local. They know the area, climate, and building standards of Mumbai.",
  },
];

export default function About() {
  return (
    <div>
      <section
        className="relative py-20 md:py-28 text-white overflow-hidden"
        data-testid="section-about-header"
      >
        <img src={headerImg} alt="BUILDTECH INDIA construction work" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">About Us</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg leading-tight">30+ Years of<br />Building Trust</h1>
            <p className="text-white/80 text-lg max-w-xl drop-shadow leading-relaxed">
              Local roots, honest hands. Learn who we are and why Thane's residents trust us with their most important projects.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-owner-story">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Founder</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sayyed Aslam — Builder,<br />Neighbor, Expert
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                Sayyed Aslam started BUILDTECH INDIA CONTRACTOR in Thane over 30 years ago with nothing but a toolbox, a few loyal workers, and an unshakeable belief in doing honest work.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                From small repairs in local chawls to multi-floor apartment renovations, he has been involved in every single project personally. He walks the site, checks the work, and makes sure every client is satisfied.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Based in Panchganga Road, Thane (W), we are not a company you call from an ad — we are your neighbors. Our clients recommend us to their children, and their children come back to us. That is the trust we have built over three decades.
              </p>

              <div className="relative pl-5 border-l-2 border-primary/30 mb-8">
                <blockquote className="text-foreground/80 italic leading-relaxed">
                  "Every wall I build, every floor I tile — I do it as if it is my own home. That is my promise."
                </blockquote>
                <p className="mt-2 text-sm font-semibold text-primary tracking-wide">SAYYED ASLAM, FOUNDER</p>
              </div>

              <div className="flex items-center gap-6 mb-8 flex-wrap">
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

              <Button asChild size="lg" className="rounded-sm font-bold px-8" data-testid="button-contact-owner">
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Speak with Sayyed Aslam
                </a>
              </Button>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-sm overflow-hidden h-52 col-span-2">
                  <img src={founderImg1} alt="Building construction with scaffolding" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-sm overflow-hidden h-40">
                  <img src={founderImg2} alt="TV unit and interior finishing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-sm overflow-hidden h-40">
                  <img src={founderImg3} alt="Modular kitchen cabinets" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30" data-testid="section-values">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">How We Work</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-card border border-border rounded-sm p-6 hover:border-primary/40 hover:shadow-lg transition-all group relative overflow-hidden"
                data-testid={`card-value-${v.title.toLowerCase().replace(/[,\s]+/g, '-')}`}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/0 group-hover:bg-primary transition-colors duration-300" />
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <v.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-lg">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative py-16 md:py-20 text-white overflow-hidden"
        data-testid="section-why-choose"
      >
        <img src={ctaImg} alt="Roofing construction work" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/80" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-10">
            <div className="inline-block bg-primary/30 text-white px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/40">Trust</div>
            <h2 className="text-3xl md:text-4xl font-bold">Why Thane Trusts Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 max-w-4xl mx-auto mb-10">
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
                <span className="text-sm leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-sm font-bold px-8 bg-primary hover:bg-primary/90" data-testid="button-get-quote-about">
              <Link href="/contact">Get Your Free Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-sm font-bold px-8 border-white/30 text-white hover:bg-white/10 bg-transparent">
              <Link href="/projects">
                View Our Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
