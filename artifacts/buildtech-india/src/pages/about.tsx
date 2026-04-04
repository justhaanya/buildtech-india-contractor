import { Link } from "wouter";
import { CheckCircle, Award, Phone, Users, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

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

const milestones = [
  { year: "1994", event: "Started as a small masonry contractor in Thane" },
  { year: "2000", event: "Expanded to full residential construction services" },
  { year: "2008", event: "Completed 100th project — a landmark apartment complex in Thane West" },
  { year: "2015", event: "Added interior finishing, tiling and painting division" },
  { year: "2024", event: "30+ years serving Thane with 500+ projects completed" },
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section
        className="py-16 md:py-24 text-white relative"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(20, 30%, 22%) 100%)" }}
        data-testid="section-about-header"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">About Us</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">30+ Years of Building Trust</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Local roots, honest hands. Learn who we are and why Thane's residents trust us with their most important projects.
          </p>
        </div>
      </section>

      {/* Owner Story */}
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
              <div className="bg-muted/50 rounded-sm p-8 border border-border">
                <blockquote className="text-xl font-serif italic text-foreground leading-relaxed">
                  "Every wall I build, every floor I tile — I do it as if it is my own home. That is my promise."
                </blockquote>
                <p className="mt-4 font-bold text-primary">— Sayyed Aslam, Founder</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary text-primary-foreground rounded-sm p-6 text-center">
                  <div className="text-4xl font-bold mb-1">30+</div>
                  <div className="text-sm font-medium opacity-90">Years in Thane</div>
                </div>
                <div className="bg-card border border-border rounded-sm p-6 text-center">
                  <div className="text-4xl font-bold text-foreground mb-1">500+</div>
                  <div className="text-sm font-medium text-muted-foreground">Projects Done</div>
                </div>
                <div className="bg-card border border-border rounded-sm p-6 text-center">
                  <div className="text-4xl font-bold text-foreground mb-1">1000+</div>
                  <div className="text-sm font-medium text-muted-foreground">Happy Families</div>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-sm p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm font-medium text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-muted/40" data-testid="section-values">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">How We Work</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card border border-border rounded-sm p-6 hover:border-primary/40 hover:shadow-md transition-all" data-testid={`card-value-${v.title.toLowerCase().replace(/[,\s]+/g, '-')}`}>
                <div className="bg-primary/10 w-12 h-12 rounded-sm flex items-center justify-center mb-4">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-background" data-testid="section-timeline">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Journey</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">30 Years in Thane</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 mb-8 last:mb-0" data-testid={`milestone-${m.year}`}>
                <div className="flex flex-col items-center">
                  <div className="bg-primary text-primary-foreground font-bold text-sm px-3 py-1 rounded-sm whitespace-nowrap">{m.year}</div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-full bg-border mt-2 min-h-8" />}
                </div>
                <div className="pb-8">
                  <p className="text-foreground leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-muted/40" data-testid="section-why-choose">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Thane Trusts Us</h2>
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
              <div key={point} className="flex items-start gap-3 text-foreground">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" className="rounded-sm font-bold px-8" data-testid="button-get-quote-about">
              <Link href="/contact">Get Your Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
