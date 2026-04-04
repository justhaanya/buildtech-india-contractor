import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Hammer } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="bg-foreground text-background py-2 px-4 md:px-8 text-sm flex justify-between items-center">
        <div className="hidden md:block">
          Shop No.5, Panchganga Road, Thane (W), Mumbai
        </div>
        <div className="flex gap-4 w-full md:w-auto justify-center md:justify-end">
          <a href="tel:9833717707" className="hover:text-primary transition-colors flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="font-medium">+91 9833717707</span>
          </a>
          <span className="hidden md:inline">|</span>
          <a href="tel:8652311123" className="hover:text-primary transition-colors hidden md:inline-flex items-center gap-2">
            <span className="font-medium">+91 8652311123</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-sm text-primary-foreground">
              <Hammer className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl md:text-2xl leading-none text-foreground tracking-tight">BUILDTECH INDIA</span>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Contractor</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="lg" className="font-bold tracking-wide rounded-sm shadow-md">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-lg font-medium p-2 rounded-md ${
                  location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="lg" className="w-full mt-2 font-bold rounded-sm">
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Get a Quote</Link>
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background border-t border-border/10 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-sm text-primary-foreground">
                <Hammer className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-background tracking-tight">BUILDTECH INDIA</span>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Contractor</span>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Turn a Dream Into Reality. Local Thane-based contractor with 30+ years of trusted experience building homes and structures that last generations.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6 text-background border-b border-border/20 pb-2 inline-block">Contact Info</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="mt-1 font-bold text-primary">A</div>
                <span>Shop No.5, Panchganga Road,<br/>Thane (W), Mumbai, Maharashtra</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="font-bold text-primary">P</div>
                <div className="flex flex-col">
                  <a href="tel:9833717707" className="hover:text-primary transition-colors">+91 9833717707</a>
                  <a href="tel:8652311123" className="hover:text-primary transition-colors">+91 8652311123</a>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6 text-background border-b border-border/20 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 md:px-8 mt-12 pt-6 border-t border-border/10 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Buildtech India Contractor. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
