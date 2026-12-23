import { GitFork, Hammer, Lightbulb, MessagesSquare, PartyPopper, Sprout } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Activity {
  Icon: LucideIcon;
  text: string;
}

export const activities: Activity[] = [
  { Icon: MessagesSquare, text: "Trocar conhecimento e experiências" },
  { Icon: Hammer, text: "Construir projetos juntos" },
  { Icon: Sprout, text: "Aprender novas tecnologias" },
  { Icon: Lightbulb, text: "Experimentar com ideias" },
  { Icon: GitFork, text: "Contribuir para open source" },
  { Icon: PartyPopper, text: "Se divertir e fazer amigos" },
];

export const roles: string[] = ["QA", "Backend", "Frontend", "Fullstack", "Designers", "Analista de Dados", "Cientista de Dados", "Product Manager"];

export const languages: string[] = ["JavaScript", "Java", "Clojure", "PHP", "TypeScript", "Python", "Rust", "Go", "C++", "Kotlin", "Scala"];
