import carameloMascot from "@/assets/caramelo-mascot.png";
import { MapPin } from "lucide-react";
import CollarTag from "@/components/CollarTag";
import SocialButtons from "@/components/SocialButtons";

const HeroSection = () => {
  return (
    <section id="hero" aria-labelledby="hero-title" className="min-h-svh flex items-center px-4 pt-20 pb-8">
      <div className="w-full max-w-6xl 2xl:max-w-7xl mx-auto grid sm:grid-cols-[3fr_2fr] items-center gap-6 md:gap-12">
        <div className="order-last sm:order-first">
          <h1 id="hero-title" className="mb-4 md:mb-6">
            Aqui se aprende tecnologia em matilha
          </h1>

          <p className="text-xl text-muted-foreground mb-6 max-w-[48ch]">
            A Caramelo Tech é um cantinho acolhedor da internet onde amigos se juntam para aprender,
            construir e compartilhar conhecimento.
          </p>

          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8">
            <CollarTag className="py-1 pl-2.5 pr-3 text-sm">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              Fortaleza, Ceará
            </CollarTag>
            abertos ao mundo
          </p>

          <SocialButtons />
        </div>

        {/* Sized by the viewport height so the whole hero fits on screen */}
        <img
          id="hero-mascot"
          src={carameloMascot}
          alt="Mascote da Caramelo Tech: um vira-lata caramelo sorrindo, com fones de ouvido"
          width={832}
          height={832}
          className="w-[clamp(7rem,calc(100svh-36rem),18rem)] sm:w-[min(100%,70svh)] h-auto sm:justify-self-center"
        />
      </div>
    </section>
  );
};

export default HeroSection;
