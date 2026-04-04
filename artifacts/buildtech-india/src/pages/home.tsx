import { Link } from "wouter";
import { Phone, CheckCircle, Award, Users, Home as HomeIcon, Wrench, Paintbrush, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { icon: HomeIcon, title: "Residential Construction", desc: "New homes, apartments, bungalows built to last." },
  { icon: Wrench, title: "Renovation & Repair", desc: "Complete structural repairs and home renovation." },
  { icon: Paintbrush, title: "Interior Finishing", desc: "Tiling, painting, false ceilings, woodwork." },
  { icon: ShieldCheck, title: "Structural Work", desc: "RCC, waterproofing, drainage and more." },
];

const stats = [
  { value: "30+", label: "Years of Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "1000+", label: "Happy Families" },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(20, 30%, 22%) 60%, hsl(12, 60%, 28%) 100%)",
        }}
        data-testid="section-hero"
      >
        {/* Texture overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.05) 10px,
              rgba(255,255,255,0.05) 20px
            )`,
          }}
        />

        <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-2 rounded-sm mb-6 border border-primary/30">
            <Award className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold tracking-wider uppercase text-white/80">30+ Years of Trusted Experience in Thane</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            We <span className="text-primary">Build</span> Your<br />
            Dream Into Reality
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            BUILDTECH INDIA CONTRACTOR — Thane's most trusted local contractor. From foundations to finishing, we build with pride, precision, and care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="text-lg font-bold px-8 py-6 rounded-sm shadow-lg bg-primary hover:bg-primary/90"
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
              className="text-lg font-bold px-8 py-6 rounded-sm border-white/30 text-white hover:bg-white/10 bg-transparent"
              data-testid="button-get-quote"
            >
              <Link href="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8 md:py-12" data-testid="section-stats">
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

      {/* About Summary */}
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
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/10 rounded-sm p-6 flex flex-col items-center text-center border border-primary/20">
                <Award className="h-10 w-10 text-primary mb-3" />
                <div className="font-bold text-lg text-foreground">30+ Years</div>
                <div className="text-sm text-muted-foreground mt-1">In Business</div>
              </div>
              <div className="bg-muted rounded-sm p-6 flex flex-col items-center text-center">
                <Users className="h-10 w-10 text-primary mb-3" />
                <div className="font-bold text-lg text-foreground">Family Values</div>
                <div className="text-sm text-muted-foreground mt-1">Owner-led Team</div>
              </div>
              <div className="bg-muted rounded-sm p-6 flex flex-col items-center text-center">
                <HomeIcon className="h-10 w-10 text-primary mb-3" />
                <div className="font-bold text-lg text-foreground">Local Focus</div>
                <div className="text-sm text-muted-foreground mt-1">Thane & Mumbai</div>
              </div>
              <div className="bg-primary/10 rounded-sm p-6 flex flex-col items-center text-center border border-primary/20">
                <ShieldCheck className="h-10 w-10 text-primary mb-3" />
                <div className="font-bold text-lg text-foreground">Quality Work</div>
                <div className="text-sm text-muted-foreground mt-1">Guaranteed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-muted/40" data-testid="section-services-preview">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4">Our Services</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What We Build & Fix</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.title} className="bg-card border border-border rounded-sm p-6 hover:border-primary/40 hover:shadow-md transition-all group" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="bg-primary/10 w-12 h-12 rounded-sm flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-lg">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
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

      {/* CTA Section */}
      <section
        className="py-16 md:py-24 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-cta"
      >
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
