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
      "Escolha um repositório, faça um fork e mande sua mudança. Corrigir uma vírgula também conta.",
    href: "https://github.com/orgs/caramelotech/repositories",
  },
  {
    Icon: Bug,
    title: "Fareje um bug",
    description: "Achou algo estranho? Conte o que aconteceu numa issue do projeto.",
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
    description: "É o nosso biscoito. Deixe uma nos repos que curtir.",
    href: "https://github.com/caramelotech",
  },
];
