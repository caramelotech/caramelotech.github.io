import carameloMascot from "@/assets/caramelo-mascot.png";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn("404: rota não encontrada:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 bg-background">
      <div className="text-center">
        <img src={carameloMascot} alt="" width={832} height={832} className="w-32 h-auto mx-auto mb-6" />
        <h1 className="mb-4 text-4xl">Esta página fugiu de casa</h1>
        <p className="mb-4 text-xl text-muted-foreground">Erro 404: procuramos por aqui e este endereço não existe.</p>
        <div className="flex flex-col items-center gap-2">
          <a href="/" className="inline-block py-1 text-caramelo underline hover:no-underline">
            Voltar para o início
          </a>
          <a href="/#sobre" className="inline-block py-1 text-caramelo underline hover:no-underline">
            Sobre a comunidade
          </a>
          <a href="/#projetos" className="inline-block py-1 text-caramelo underline hover:no-underline">
            Ver projetos
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
