import carameloMascot from "@/assets/caramelo-mascot-outline.png";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section id="hero" aria-labelledby="hero-title" className="min-h-svh flex items-center px-4 pt-20 pb-8">
      <div className="w-full max-w-6xl 2xl:max-w-7xl mx-auto grid sm:grid-cols-[3fr_2fr] items-center gap-6 md:gap-12">
        <div className="order-last sm:order-first">
          <h1 id="hero-title" className="mb-4 md:mb-6">
            Aqui se aprende tecnologia em matilha
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-[48ch]">
            Somos uma comunidade open source de Fortaleza. A gente constrói jogos, apps e materiais
            de estudo no GitHub, e você pode contribuir com qualquer um deles.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="text-base">
              <a href="#projects">Escolher um projeto</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <a href="https://github.com/caramelotech" target="_blank" rel="noopener noreferrer">
                <Github />
                Ver no GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Sized by the viewport height so the whole hero fits on screen */}
        <img
          id="hero-mascot"
          src={carameloMascot}
          alt="Mascote da Caramelo Tech: um vira-lata caramelo sorrindo, com fones de ouvido"
          width={872}
          height={872}
          className="w-[clamp(7rem,calc(100svh-36rem),18rem)] sm:w-[min(100%,70svh)] h-auto sm:justify-self-center"
        />
      </div>
    </section>
  );
};

export default HeroSection;
