import { Link, useLocation } from "wouter";
import { Phone, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      <div className="bg-foreground text-background py-2 px-4 md:px-8 text-sm flex justify-between items-center">
        <div className="hidden md:block font-medium">
          Shop No.5, Panchganga Road, Thane (W), Mumbai
        </div>
        <div className="flex gap-3 sm:gap-4 w-full md:w-auto justify-center md:justify-end min-w-0">
          <a href="tel:9833717707" className="hover:text-primary transition-colors flex items-center gap-2 min-w-0">
            <Phone className="h-4 w-4" />
            <span className="font-medium whitespace-nowrap">+91 9833717707</span>
          </a>
          <span className="hidden md:inline">|</span>
          <a href="tel:8652311123" className="hover:text-primary transition-colors hidden md:inline-flex items-center gap-2">
            <span className="font-medium">+91 8652311123</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-10 flex flex-col md:flex-row md:h-20 md:items-center md:justify-between py-4 md:py-0 gap-3 md:gap-0">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="bg-primary p-2 rounded-lg text-primary-foreground shadow-sm">
                <Hammer className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base md:text-xl leading-none text-foreground tracking-tight font-sans">BUILDTECH INDIA</span>
                <span className="text-[9px] md:text-xs font-medium text-muted-foreground uppercase tracking-[0.2em]">Contractor</span>
              </div>
            </Link>
          </div>

          <nav className="flex w-full max-w-full items-center justify-start sm:justify-center md:justify-end gap-4 md:gap-8 overflow-x-auto scrollbar-hide mt-2 md:mt-0 pb-1 md:pb-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] md:text-sm font-semibold transition-all duration-200 hover:text-primary whitespace-nowrap relative px-1 ${
                  location === link.href
                    ? "text-primary after:absolute after:bottom-[-6px] after:left-0 after:right-0 after:h-[2px] after:bg-primary after:rounded-full"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="sm" className="font-bold tracking-wide whitespace-nowrap text-[11px] md:text-sm px-3 md:px-6 py-1.5 md:py-2.5 ml-1">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>

      <footer className="bg-foreground text-background border-t border-border/10 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary p-2 rounded-lg text-primary-foreground shadow-sm">
                <Hammer className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-background tracking-tight font-sans">BUILDTECH INDIA</span>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-[0.2em]">Contractor</span>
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
              <li className="flex items-center gap-3">
                <div className="font-bold text-primary">E</div>
                <a href="mailto:buildtect.ic.5115@gmail.com" className="hover:text-primary transition-colors">buildtect.ic.5115@gmail.com</a>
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
