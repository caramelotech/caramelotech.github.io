import { Globe, Linkedin, Instagram, Github } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Tag from "@/components/Tag";
import type { Member } from "@/types/member";
import { resolveImagePath } from "@/utils/path";

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

const SocialLink = ({ href, icon, label }: SocialLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-2.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
  >
    {icon}
  </a>
);

const MemberCard = ({ member }: { member: Member }) => {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="h-full rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
      <Avatar className="h-32 w-32 bg-muted">
        <AvatarImage src={resolveImagePath(member.photo)} alt={member.name} loading="lazy" />
        <AvatarFallback className="bg-muted text-foreground text-lg font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-lg">
          {member.name}
        </h3>
        <p className="text-muted-foreground">
          {member.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-2">
          {member.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <div className="flex -ml-2.5 -mb-2.5">
        {member.website && (
          <SocialLink
            href={member.website}
            icon={<Globe className="h-5 w-5" />}
            label={`Site pessoal de ${member.name}`}
          />
        )}
        {member.linkedin && (
          <SocialLink
            href={member.linkedin}
            icon={<Linkedin className="h-5 w-5" />}
            label={`LinkedIn de ${member.name}`}
          />
        )}
        {member.instagram && (
          <SocialLink
            href={member.instagram}
            icon={<Instagram className="h-5 w-5" />}
            label={`Instagram de ${member.name}`}
          />
        )}
        {member.github && (
          <SocialLink
            href={member.github}
            icon={<Github className="h-5 w-5" />}
            label={`GitHub de ${member.name}`}
          />
        )}
      </div>
    </div>
  );
};

export default MemberCard;
