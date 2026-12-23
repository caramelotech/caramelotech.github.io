import { Gamepad2, HeartHandshake, Shapes, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Value {
  Icon: LucideIcon;
  text: string;
}

export const values: Value[] = [
  { Icon: HeartHandshake, text: "Colaboração antes de competição" },
  { Icon: Wrench, text: "Aprender fazendo" },
  { Icon: Shapes, text: "Diversidade de ideias e pessoas" },
  { Icon: Gamepad2, text: "Diversão enquanto programa" },
];
