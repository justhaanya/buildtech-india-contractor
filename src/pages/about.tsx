import { Link } from "wouter";
import { CheckCircle, Award, Phone, Users, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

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

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const header = useScrollReveal();
  const founder = useScrollReveal();
  const quote = useScrollReveal();
  const valuesSection = useScrollReveal();
  const trustSection = useScrollReveal();

  return (
    <div>
      <section
        className="py-16 md:py-24 text-white relative"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(20, 30%, 22%) 100%)" }}
        data-testid="section-about-header"
        data-full-width
      >
        <div
          ref={header.ref}
          className={`container mx-auto px-4 md:px-8 text-center transition-all duration-700 ${header.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="inline-block bg-primary/20 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">About Us</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">30+ Years of Building Trust</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Local roots, honest hands. Learn who we are and why Thane's residents trust us with their most important projects.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" data-testid="section-owner-story">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div
              ref={founder.ref}
              className={`transition-all duration-700 delay-100 ${founder.visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">Our Founder</div>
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
              <Button asChild size="lg" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap rounded-lg font-bold px-5 md:px-8" data-testid="button-contact-owner">
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Speak with Sayyed Aslam
                </a>
              </Button>
            </div>
            <div
              ref={quote.ref}
              className={`space-y-6 transition-all duration-700 delay-200 ${quote.visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <div className="bg-muted/50 rounded-lg p-6 md:p-8 border-l-3 border-primary">
                <blockquote className="text-xl md:text-2xl text-foreground/80 leading-relaxed" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}>
                  "Every wall I build, every floor I tile — I do it as if it is my own home. That is my promise."
                </blockquote>
                <p className="mt-4 text-base font-semibold text-primary" style={{ fontFamily: "'Poppins', sans-serif" }}>— Sayyed Aslam, Founder</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary text-white rounded-lg p-5 text-center">
                  <span className="text-2xl md:text-3xl font-bold block"><AnimatedCounter target={30} suffix="+" /></span>
                  <span className="text-xs font-bold text-white mt-1 block">Years</span>
                </div>
                <div className="border border-border rounded-lg p-5 text-center">
                  <span className="text-2xl md:text-3xl font-bold text-foreground block"><AnimatedCounter target={500} suffix="+" /></span>
                  <span className="text-xs font-bold text-foreground mt-1 block">Projects Done</span>
                </div>
                <div className="border border-border rounded-lg p-5 text-center">
                  <span className="text-2xl md:text-3xl font-bold text-foreground block"><AnimatedCounter target={1000} suffix="+" /></span>
                  <span className="text-xs font-bold text-foreground mt-1 block">Happy Families</span>
                </div>
                <div className="bg-primary text-white rounded-lg p-5 text-center">
                  <span className="text-2xl md:text-3xl font-bold block">100%</span>
                  <span className="text-xs font-bold text-white mt-1 block">Client Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/40" data-testid="section-values">
        <div className="container mx-auto px-4 md:px-8">
          <div
            ref={valuesSection.ref}
            className={`text-center mb-12 transition-all duration-700 ${valuesSection.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">How We Work</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`card-soft p-6 hover:border-primary/40 hover:shadow-md transition-all duration-500 group ${valuesSection.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: valuesSection.visible ? `${200 + i * 100}ms` : "0ms" }}
                data-testid={`card-value-${v.title.toLowerCase().replace(/[,\s]+/g, '-')}`}
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background" data-testid="section-why-choose">
        <div className="container mx-auto px-4 md:px-8">
          <div
            ref={trustSection.ref}
            className={`text-center mb-10 transition-all duration-700 ${trustSection.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Thane Trusts Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10">
              {[
              "Licensed and experienced contractor",
              "Owner Sayyed Aslam personally oversees every project",
              "Skilled local workers familiar with Mumbai's building norms",
              "Clear quotation with no surprise costs",
              "Free site visit before any commitment",
              "Completed projects speak for themselves",
            ].map((point, i) => (
              <div
                key={point}
                className={`flex items-start gap-3 text-foreground transition-all duration-500 ${trustSection.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: trustSection.visible ? `${200 + i * 80}ms` : "0ms" }}
              >
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className={`text-center transition-all duration-700 delay-700 ${trustSection.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <Button asChild size="lg" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap rounded-lg font-bold px-5 md:px-8" data-testid="button-get-quote-about">
              <Link href="/contact">Get Your Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

