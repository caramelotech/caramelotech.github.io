import { CalendarCheck, Dumbbell, ExternalLink, Gamepad2, Github, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Plaquinha from "@/components/Plaquinha";
import Tag from "@/components/Tag";
import type { Project } from "@/types/project";

const statusLabels: Record<string, string> = {
  wip: "Em desenvolvimento",
  archived: "Arquivado",
};

const icons: Record<string, LucideIcon> = {
  "snake-battle": Gamepad2,
  migles: CalendarCheck,
  chapadinhos: Dumbbell,
  "caramelotech-site": Globe,
};

/** "Ativo" é o esperado; a plaquinha só aparece quando há algo a avisar. */
const StatusBadge = ({ status }: { status?: string }) =>
  status && status !== "active" ? (
    <Plaquinha>
      <span aria-hidden="true" className="h-2 w-2 rounded-full border border-secondary" />
      {statusLabels[status] ?? status}
    </Plaquinha>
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
    <li className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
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
  <li className="grid lg:grid-cols-[11rem_1fr_auto] gap-x-8 gap-y-3 py-6 border-t border-border">
    <div className="flex flex-wrap lg:flex-col items-center lg:items-start gap-2">
      <h4>{project.name}</h4>
      <StatusBadge status={project.status} />
    </div>

    <div>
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
