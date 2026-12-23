import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import carameloMascot from "@/assets/caramelo-mascot.png";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks } from "@/data/navigation";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navLinks.forEach(({ href }) => {
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          setActiveSection((current) => {
            if (entry.isIntersecting) return id;
            return current === id ? "" : current;
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 bg-background border-b border-border">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={carameloMascot} alt="" width={32} height={32} />
          <span className="font-heading font-semibold text-lg text-foreground">
            Caramelo <span className="text-caramelo">Tech</span>
          </span>
        </a>

        {/* Desktop */}
        <nav aria-label="Principal" className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => {
            const isActive = activeSection === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`py-2 text-sm font-medium underline-offset-8 decoration-2 transition-colors ${
                  isActive ? "text-caramelo underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <ThemeToggle />
        </nav>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2.5 -mr-2.5 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav aria-label="Principal" className="md:hidden pb-4">
          {navLinks.map((l) => {
            const isActive = activeSection === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "true" : undefined}
                className={`block py-3 font-medium underline-offset-8 decoration-2 transition-colors ${
                  isActive ? "text-caramelo underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
