import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import logoDark from "@/assets/logo-dark.svg";
import logoLight from "@/assets/logo-light.svg";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks } from "@/data/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMenuOpen]);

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
    <header ref={headerRef} id="navbar" className="fixed top-0 left-0 right-0 z-50 px-4 bg-background border-b border-border">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 text-link underline"
      >
        Pular para o conteúdo
      </a>
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto h-16 flex items-center gap-2 md:gap-6">
        <a href="#" className="shrink-0 mr-auto py-2">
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
                className={`py-3 text-sm underline-offset-8 decoration-2 transition-colors ${
                  isActive ? "text-link underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <ThemeToggle />

        <button
          ref={menuButtonRef}
          id="menu-toggle"
          className="md:hidden p-2.5 -mr-2.5 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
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
