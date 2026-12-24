import { Gamepad2, GraduationCap, HeartHandshake, Layers, Shapes, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Value {
  Icon: LucideIcon;
  title: string;
  description: string;
}

export const values: Value[] = [
  {
    Icon: Wrench,
    title: "Aprender fazendo",
    description: "Projeto real ensina mais do que exemplo solto.",
  },
  {
    Icon: Layers,
    title: "Profundidade",
    description: "Todo mundo pode começar do básico, e a gente ajuda a ir além dele.",
  },
  {
    Icon: GraduationCap,
    title: "Quem sabe compartilha",
    description: "Ensinar também é um jeito de crescer.",
  },
  {
    Icon: HeartHandshake,
    title: "Colaboração antes de competição",
    description: "O crédito é de quem participou.",
  },
  {
    Icon: Shapes,
    title: "Gente diferente, ideias diferentes",
    description: "QA, design, back, front e quem está começando.",
  },
  {
    Icon: Gamepad2,
    title: "Diversão faz parte",
    description: "Ninguém fica onde não gosta de estar.",
  },
];
