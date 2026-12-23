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
      "O guia mostra o caminho: do fork, que é a sua cópia do projeto, até o envio da mudança.",
    href: "https://github.com/caramelotech/.github/blob/main/.github/CONTRIBUTING.md",
  },
  {
    Icon: Bug,
    title: "Relate um bug",
    description: "Escolha o projeto e abra uma issue, o registro público de problemas e tarefas.",
    href: "https://github.com/orgs/caramelotech/repositories",
  },
  {
    Icon: Lightbulb,
    title: "Compartilhe uma ideia",
    description: "Puxe a conversa nas Discussions, o fórum da comunidade no GitHub.",
    href: "https://github.com/orgs/caramelotech/discussions",
  },
  {
    Icon: Star,
    title: "Dê uma estrela",
    description: "Deixe uma nos repositórios de que você gostar.",
    href: "https://github.com/caramelotech",
  },
];
