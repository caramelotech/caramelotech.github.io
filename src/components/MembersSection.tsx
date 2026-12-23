import { useState } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import MemberCard from "@/components/MemberCard";
import { z } from "zod";
import membersData from "@/data/members.json";
import { cn } from "@/lib/utils";
import { MemberSchema } from "@/types/member";
import { resolveImagePath } from "@/utils/path";

// Shuffled on every visit so nobody is always at the end of the line.
const members = z
  .array(MemberSchema)
  .parse(membersData)
  .map((member) => ({ member, order: Math.random() }))
  .sort((a, b) => a.order - b.order)
  .map(({ member }) => member);

const MembersSection = () => {
  const [selected, setSelected] = useState(members[0]);

  return (
    <div>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:inline-block focus:mb-4 text-link underline"
      >
        Pular lista de membros
      </a>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <ul id="members-faces" className="grid grid-cols-5 content-start gap-y-4 lg:gap-y-8">
          {members.map((member) => {
            const isSelected = member === selected;
            return (
              <li key={member.name}>
                <button
                  type="button"
                  aria-label={member.name}
                  aria-pressed={isSelected}
                  aria-controls="members-cards"
                  onClick={() => setSelected(member)}
                  className={cn(
                    "w-full flex flex-col items-center gap-2 rounded-md py-1 text-sm transition-colors hover:text-foreground",
                    isSelected ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <Avatar
                    className={cn(
                      "h-14 w-14 sm:h-20 sm:w-20 bg-muted ring-2 ring-offset-2 ring-offset-background transition-shadow",
                      isSelected ? "ring-secondary" : "ring-transparent",
                    )}
                  >
                    <AvatarImage src={resolveImagePath(member.photo)} alt="" />
                  </Avatar>
                  {member.name.split(" ")[0]}
                </button>
              </li>
            );
          })}
        </ul>

        {/* All cards share one grid cell, so the tallest sets the height and the page never jumps. */}
        <div id="members-cards" className="grid">
          {members.map((member) => (
            <div
              key={member.name}
              className={cn("[grid-area:1/1]", member !== selected && "invisible")}
            >
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {selected.name}: {selected.description}
      </p>

      <p className="mt-8 text-muted-foreground">
        Já faz parte e não está aqui?{" "}
        <a
          href="https://github.com/caramelotech/caramelotech.github.io/blob/main/.github/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link underline underline-offset-4 hover:no-underline"
        >
          Adicione seu card
        </a>
      </p>
    </div>
  );
};

export default MembersSection;
