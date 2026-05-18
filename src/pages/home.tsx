import { Link } from "wouter";
import { Phone, CheckCircle, Award, Home as HomeIcon, Wrench, Paintbrush, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cardHover, fadeIn, fadeInUp, hoverLift, stagger } from "@/lib/motion-presets";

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
    <motion.div variants={stagger(0.12)} initial="hidden" animate="visible">
      <motion.section
        className="relative min-h-[60vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
        data-full-width
        variants={fadeIn}
      >
        <img
          src={heroImg}
          alt="BUILDTECH INDIA - False ceiling with LED lighting"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center center", filter: "brightness(1.05) contrast(1.1)" }}
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(15, 23, 42, 0.75), rgba(0, 0, 0, 0.85))",
            backdropFilter: "blur(2px)",
          }}
        />

        <motion.div
          className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto py-18 md:py-28"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-primary-foreground px-5 py-2.5 rounded-full mb-8 border border-white/20 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Award className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold tracking-wider uppercase text-white/90">30+ Years of Trusted Experience</span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-[1.1] tracking-tight"
            style={{ textShadow: "0 3px 24px rgba(0,0,0,0.5)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            We <span className="text-primary">Build</span> Your<br />
            Dream Into Reality
          </motion.h1>

          <motion.p
            className="text-base md:text-xl text-white/85 mb-10 md:mb-14 max-w-2xl mx-auto leading-relaxed"
            style={{ textShadow: "0 1px 10px rgba(0,0,0,0.35)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            BUILDTECH INDIA CONTRACTOR — Thane's most trusted contractor. From foundations to finishing, we build with pride, precision, and care.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div {...hoverLift}>
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-5 rounded-2xl shadow-[0_18px_60px_-28px_rgba(197,69,12,0.65)] bg-primary hover:bg-primary/90"
                data-testid="button-call-now"
              >
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now: 98337 17707
                </a>
              </Button>
            </motion.div>
            <motion.div {...hoverLift}>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-5 rounded-2xl border-white/30 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm"
                data-testid="button-get-quote"
              >
                <Link href="/contact">Get Free Quote</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="bg-primary py-10 md:py-14"
        data-testid="section-stats"
        data-full-width
        variants={fadeInUp}
        custom={0.1}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                variants={fadeInUp}
                custom={0.12 + i * 0.05}
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/80 font-medium uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-background"
        data-testid="section-about-summary"
        variants={fadeInUp}
        custom={0.12}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp} custom={0.14}>
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">About Us</div>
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
              <motion.div {...hoverLift}>
                <Button asChild className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap rounded-lg font-bold px-5 md:px-8" size="lg" data-testid="button-learn-more">
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </motion.div>
            </motion.div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <motion.div className="rounded-lg overflow-hidden h-48" variants={fadeInUp} custom={0.18}>
                  <img src={aboutImg1} alt="Interior design work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" style={{ filter: "brightness(1.05) contrast(1.1)" }} loading="lazy" decoding="async" />
                </motion.div>
                <motion.div className="rounded-lg overflow-hidden h-32" variants={fadeInUp} custom={0.2}>
                  <img src={aboutImg2} alt="TV unit installation" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" style={{ filter: "brightness(1.05) contrast(1.1)" }} loading="lazy" decoding="async" />
                </motion.div>
              </div>
              <div className="space-y-3 mt-6">
                <motion.div className="rounded-lg overflow-hidden h-32" variants={fadeInUp} custom={0.22}>
                  <img src={aboutImg3} alt="False ceiling with chandelier" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" style={{ filter: "brightness(1.05) contrast(1.1)" }} loading="lazy" decoding="async" />
                </motion.div>
                <motion.div className="rounded-lg overflow-hidden h-48" variants={fadeInUp} custom={0.24}>
                  <img src={aboutImg4} alt="Roofing construction work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" style={{ filter: "brightness(1.05) contrast(1.1)" }} loading="lazy" decoding="async" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-muted/40"
        data-testid="section-services-preview"
        variants={fadeInUp}
        custom={0.12}
        viewport={{ once: true, amount: 0.22 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">Our Services</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What We Build & Fix</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                className="card-soft overflow-hidden transition-all group"
                data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                variants={fadeInUp}
                custom={0.15 + i * 0.05}
                {...cardHover}
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ filter: "brightness(1.05) contrast(1.1)" }} loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-primary/90 w-9 h-9 rounded-lg flex items-center justify-center">
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground mb-2 text-lg">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <motion.div {...hoverLift}>
              <Button asChild variant="outline" size="lg" className="rounded-lg font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-all-services">
                <Link href="/services">View All Services</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 md:py-28 bg-background"
        data-testid="section-faq"
        variants={fadeInUp}
        custom={0.12}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">FAQ</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Need answers?</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Here are the most common questions our clients ask about our construction services.
            </p>
          </div>
          <div className="space-y-7">
            {[
              {
                q: "What areas do you serve?",
                a: "We are based in Thane, Mumbai, and proudly serve the surrounding regions with our expert contracting services.",
              },
              {
                q: "How long have you been in business?",
                a: "BUILDTECH INDIA has been operating for over 30 years, building a legacy of trust and quality.",
              },
              {
                q: "Do you handle small renovations?",
                a: "Yes, we handle projects of all sizes, from minor home updates to major new constructions.",
              },
              {
                q: "How can I request a quote?",
                a: "You can easily request a quote through our website contact form or by calling us directly at our office.",
              },
              {
                q: "What is your approach to work?",
                a: "We focus on a personal, human-centered approach, ensuring clear communication and exceptional craftsmanship.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.q}
                className="rounded-2xl border border-border bg-card p-6 md:p-7 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.04 * idx }}
              >
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">{item.q}</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-background"
        data-testid="section-recent-projects"
        variants={fadeInUp}
        custom={0.12}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4">Our Work</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Recent Projects</h2>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex text-primary font-bold hover:bg-primary/10">
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {recentProjects.map((project, i) => (
              <motion.div
                key={project.title}
                className="group rounded-2xl border border-border/40 bg-card shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1"
                data-testid={`recent-project-${i}`}
                variants={fadeInUp}
                custom={0.14 + i * 0.04}
                {...cardHover}
              >
                <div className="relative rounded-t-2xl overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 sm:h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ filter: "brightness(1.05) contrast(1.05)" }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[rgba(0,0,0,0.9)] via-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0.2)]" />
                  <span className="absolute top-3 right-3 z-20 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <motion.div {...hoverLift}>
              <Button asChild variant="outline" className="rounded-lg font-bold border-primary text-primary">
                <Link href="/projects">View All Projects</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="relative py-16 md:py-24 text-white overflow-hidden"
        data-testid="section-cta"
        data-full-width
        variants={fadeInUp}
        custom={0.1}
        viewport={{ once: true, amount: 0.2 }}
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
            <motion.div {...hoverLift}>
              <Button asChild size="lg" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-6 rounded-lg bg-primary hover:bg-primary/90 shadow-lg" data-testid="button-call-cta">
                <a href="tel:9833717707">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 98337 17707
                </a>
              </Button>
            </motion.div>
            <motion.div {...hoverLift}>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto whitespace-normal sm:whitespace-nowrap text-sm md:text-lg font-bold px-5 md:px-8 py-4 md:py-6 rounded-lg border-white/30 text-white hover:bg-white/10 bg-transparent" data-testid="button-contact-cta">
                <Link href="/contact">Send a Message</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

