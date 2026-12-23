import { CalendarCheck, Dumbbell, ExternalLink, Flag, Gamepad2, Github, Globe, Languages } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import CollarTag from "@/components/CollarTag";
import Tag from "@/components/Tag";
import type { Project } from "@/types/project";

const statusLabels: Record<string, string> = {
  wip: "Em desenvolvimento",
  archived: "Arquivado",
};

const icons: Record<string, LucideIcon> = {
  flaguinho: Flag,
  bitlang: Languages,
  "snake-battle": Gamepad2,
  migles: CalendarCheck,
  chapadinhos: Dumbbell,
  "caramelotech-site": Globe,
};

/** Active is the expected status, so the tag only shows up when there is something to flag. */
const StatusBadge = ({ status }: { status?: string }) =>
  status && status !== "active" ? (
    <CollarTag>
      <span aria-hidden="true" className="h-2 w-2 rounded-full border border-secondary" />
      {statusLabels[status] ?? status}
    </CollarTag>
  ) : null;

const ProjectLinks = ({ project, demoLabel }: { project: Project; demoLabel: string }) => (
  <div className="flex flex-wrap gap-2">
    <Button variant="outline" size="sm" asChild>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Código de ${project.name}`}
      >
        <Github />
        Código
      </a>
    </Button>
    {project.demo && (
      <Button variant="outline" size="sm" asChild>
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${demoLabel}: ${project.name}`}
        >
          <ExternalLink />
          {demoLabel}
        </a>
      </Button>
    )}
  </div>
);

export const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = icons[project.id];
  return (
    <li id={`project-${project.id}`} className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-2">
          {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
          {project.name}
        </h4>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-muted-foreground flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <ProjectLinks project={project} demoLabel="Demo" />
    </li>
  );
};

export const LabRow = ({ project }: { project: Project }) => (
  <li id={`project-${project.id}`} className="grid lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] gap-x-8 gap-y-3 py-6 border-t border-border">
    <div className="flex flex-wrap items-center gap-2">
      <h4>{project.name}</h4>
      <StatusBadge status={project.status} />
    </div>

    <div className="lg:row-start-2 lg:col-span-2">
      <p className="text-muted-foreground max-w-[65ch] mb-3">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>

    <ProjectLinks project={project} demoLabel="Abrir lab" />
  </li>
);
