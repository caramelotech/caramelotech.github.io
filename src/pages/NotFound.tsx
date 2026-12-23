import carameloMascot from "@/assets/caramelo-mascot-outline.svg";
import logoDark from "@/assets/logo-dark.svg";
import logoLight from "@/assets/logo-light.svg";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Página não encontrada | Caramelo Tech";
    console.warn("404: route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <main id="not-found" className="flex min-h-screen flex-col items-center justify-center gap-12 px-4 py-8 bg-background">
      <a href="/" className="py-2">
        <img src={logoDark} alt="Caramelo Tech" width={173} height={28} className="[.light_&]:hidden" />
        <img src={logoLight} alt="Caramelo Tech" width={173} height={28} className="hidden [.light_&]:block" />
      </a>
      <div className="text-center">
        <img src={carameloMascot} alt="" width={872} height={872} className="w-32 h-auto mx-auto mb-6" />
        <h1 className="mb-4">Esta página fugiu de casa</h1>
        <p className="mb-4 text-xl text-muted-foreground">Erro 404: o endereço não existe ou mudou.</p>
        <div className="flex flex-col items-center">
          <a href="/" className="inline-block py-2.5 text-link underline hover:no-underline">
            Voltar para o início
          </a>
          <a href="/#about" className="inline-block py-2.5 text-link underline hover:no-underline">
            Sobre a comunidade
          </a>
          <a href="/#projects" className="inline-block py-2.5 text-link underline hover:no-underline">
            Ver projetos
          </a>
          <a href="/#labs" className="inline-block py-2.5 text-link underline hover:no-underline">
            Ver os labs
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
