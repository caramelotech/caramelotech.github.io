import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoDark from "@/assets/logo-dark.svg";
import logoLight from "@/assets/logo-light.svg";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks } from "@/data/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navLinks.forEach(({ href }) => {
      const id = href.slice(1);
      const section = document.getElementById(id);
      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setActiveSection((current) => {
            if (entry.isIntersecting) return id;
            return current === id ? "" : current;
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(section);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <header id="navbar" className="fixed top-0 left-0 right-0 z-50 px-4 bg-background border-b border-border">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto h-16 flex items-center justify-between">
        <a href="#" className="shrink-0">
          <img src={logoDark} alt="Caramelo Tech" width={173} height={28} className="[.light_&]:hidden" />
          <img src={logoLight} alt="Caramelo Tech" width={173} height={28} className="hidden [.light_&]:block" />
        </a>

        {/* Desktop */}
        <nav id="desktop-menu" aria-label="Principal" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`py-2 text-sm underline-offset-8 decoration-2 transition-colors ${
                  isActive ? "text-link underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <ThemeToggle id="desktop-theme-toggle" />
        </nav>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle id="mobile-theme-toggle" />
          <button
            id="menu-toggle"
            className="p-2.5 -mr-2.5 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Principal" className="md:hidden pb-4">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive ? "true" : undefined}
                className={`block py-3 underline-offset-8 decoration-2 transition-colors ${
                  isActive ? "text-link underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
