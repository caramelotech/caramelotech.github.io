import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import ProjectsSection from "@/components/ProjectsSection";
import MembersSection from "@/components/MembersSection";
import ContributeSection from "@/components/ContributeSection";
import JoinSection from "@/components/JoinSection";
import Footer from "@/components/Footer";

const Index = () => {
  // A seção ainda não existe quando o navegador procura a âncora da URL no carregamento.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />

        <section id="oque-fazemos" className="py-16 md:py-24 px-4 border-t border-border">
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
            <h2 className="mb-4">O que a gente apronta</h2>
            <WhatWeDoSection />
            <ProjectsSection />
          </div>
        </section>

        <section id="comunidade" className="py-16 md:py-24 px-4 border-t border-border">
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
            <h2 className="mb-4">Conheça a matilha</h2>
            <p className="text-muted-foreground text-xl mb-12">
              Quem faz a Caramelo Tech acontecer. A ordem muda a cada visita.
            </p>
            <MembersSection />
          </div>
        </section>

        <section id="contribuir" className="py-16 md:py-24 px-4 border-t border-border">
          <ContributeSection />
        </section>

        <section className="py-16 md:py-24 px-4 bg-card border-t border-border">
          <JoinSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
