import type { NavLink } from "@/data/navigation";

export interface Highlight {
  title: string;
  description: string;
  links: NavLink[];
}

export const highlights: Highlight[] = [
  {
    title: "Experiência que dá para mostrar",
    description:
      "Seu pull request (a mudança que você propõe em um projeto) fica público no GitHub, com seu nome. Na próxima entrevista, você abre o link e explica o que fez.",
    links: [
      {
        label: "Ver contribuições já aceitas",
        href: "https://github.com/search?q=org%3Acaramelotech+is%3Apr+is%3Amerged&type=pullrequests",
      },
    ],
  },
  {
    title: "Começando ou com estrada",
    description:
      "Está começando? Escolha um dos labs. Já programa? Escolha um projeto e proponha uma melhoria.",
    links: [
      { label: "Ver os labs", href: "#labs" },
      { label: "Ver projetos", href: "#projects" },
    ],
  },
  {
    title: "De Fortaleza para qualquer lugar",
    description:
      "A comunidade nasceu no Ceará e está aberta a quem quiser colaborar, de onde estiver.",
    links: [{ label: "Conhecer as pessoas", href: "#community" }],
  },
];
