import { ArrowUpRight, Github, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const SocialButtons = () => (
  <div className="flex flex-wrap gap-3">
    <Button asChild variant="outline" size="lg" className="text-base font-semibold">
      <a href="https://github.com/caramelotech" target="_blank" rel="noopener noreferrer">
        <Github />
        Ver no GitHub
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
    <Button asChild variant="outline" size="lg" className="text-base font-semibold">
      <a href="https://www.instagram.com/caramelo_tech" target="_blank" rel="noopener noreferrer">
        <Instagram />
        Seguir no Instagram
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  </div>
);

export default SocialButtons;
