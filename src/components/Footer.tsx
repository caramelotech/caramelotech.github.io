import { PawPrint } from "lucide-react";

const Footer = () => {
  return (
    <footer id="footer" className="py-8 px-4 border-t border-border">
      <p className="max-w-6xl 2xl:max-w-7xl mx-auto text-muted-foreground text-sm">
        <PawPrint aria-hidden="true" className="inline h-4 w-4 mr-2 align-[-0.15em]" />
        Feito com carinho pela comunidade Caramelo Tech.{" "}
        <a
          href="https://github.com/caramelotech"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link underline underline-offset-4 hover:no-underline"
        >
          Ver no GitHub
        </a>
      </p>
    </footer>
  );
};

export default Footer;
