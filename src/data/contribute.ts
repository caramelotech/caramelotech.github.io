import { Bug, GitPullRequest, Lightbulb, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ContributeWay {
  Icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

/** The first item is featured. */
export const contributeWays: ContributeWay[] = [
  {
    Icon: GitPullRequest,
    title: "Envie um pull request",
    description:
      "Escolha um repositório, faça um fork (a sua cópia do projeto) e mande sua mudança.",
    href: "https://github.com/orgs/caramelotech/repositories",
  },
  {
    Icon: Bug,
    title: "Relate um bug",
    description: "Achou algo estranho? Conte o que aconteceu em uma issue do projeto.",
    href: "https://github.com/orgs/caramelotech/repositories",
  },
  {
    Icon: Lightbulb,
    title: "Compartilhe uma ideia",
    description: "Puxe a conversa nas Discussions do GitHub.",
    href: "https://github.com/orgs/caramelotech/discussions",
  },
  {
    Icon: Star,
    title: "Dê uma estrela",
    description: "Deixe uma nos repositórios de que você gostar.",
    href: "https://github.com/caramelotech",
  },
];
