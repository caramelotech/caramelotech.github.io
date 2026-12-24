import { CalendarCheck, Dumbbell, Egg, ExternalLink, Flag, Gamepad2, Github, Globe, Languages } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import CollarTag from "@/components/CollarTag";
import Tag from "@/components/Tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import { resolveImagePath } from "@/utils/path";

const names = new Intl.ListFormat("pt-BR");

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
  desktchi: Egg,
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

/** Lazy loading also keeps the browser from downloading the hidden theme's image. */
const Screenshot = ({ path, className }: { path: string; className: string }) => (
  <img
    src={resolveImagePath(path)}
    alt=""
    width={1120}
    height={560}
    loading="lazy"
    className={cn("w-full aspect-[5/2] sm:aspect-[2/1] object-cover object-top rounded-md", className)}
  />
);

export const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = icons[project.id];
  return (
    <li id={`project-${project.id}`} className="rounded-xl bg-card p-3 flex flex-col">
      {project.image && (
        <>
          <Screenshot path={project.image.dark} className="[.light_&]:hidden" />
          <Screenshot path={project.image.light} className="hidden [.light_&]:block" />
        </>
      )}

      <div className="flex-1 p-3 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2">
            {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
            {project.name}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        <div className="flex-1">
          <p className="mb-2">{project.description}</p>
          <p className="text-sm text-muted-foreground">Feito por {names.format(project.contributors)}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.demo && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${project.name}`}>
                <ExternalLink />
                Abrir
              </a>
            </Button>
          )}
          <Button variant="outline" size="sm" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Ver código de ${project.name}`}>
              <Github />
              Ver código
            </a>
          </Button>
        </div>
      </div>
    </li>
  );
};

export const LabRow = ({ project }: { project: Project }) => (
  <li id={`project-${project.id}`} className="flex flex-col gap-2 py-6 border-t border-border">
    <div className="flex flex-wrap items-center gap-2">
      <h3>{project.name}</h3>
      {project.startHere && <CollarTag>Bom para começar</CollarTag>}
      <StatusBadge status={project.status} />
    </div>

    <p className="text-muted-foreground max-w-[60ch]">{project.description}</p>

    <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2">
      {project.demo && (
        <Button variant="outline" size="sm" asChild>
          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Abrir lab: ${project.name}`}>
            <ExternalLink />
            Abrir lab
          </a>
        </Button>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver código de ${project.name}`}
        className="py-3 text-sm text-link underline underline-offset-4 hover:no-underline"
      >
        Ver código
      </a>
    </div>
  </li>
);
