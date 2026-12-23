import { LabRow, ProjectCard } from "@/components/ProjectCard";
import { z } from "zod";
import projectsData from "@/data/projects.json";
import { ProjectSchema } from "@/types/project";

const projects = z.array(ProjectSchema).parse(projectsData);

const technicalProjects = projects.filter((project) => project.category === "project");
const labProjects = projects.filter((project) => project.category === "lab");

export const ProjectsSection = () => (
  <ul className="grid md:grid-cols-2 gap-6">
    {technicalProjects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </ul>
);

export const LabsSection = () => (
  <ul className="grid lg:grid-cols-2 gap-x-12">
    {labProjects.map((project) => (
      <LabRow key={project.id} project={project} />
    ))}
  </ul>
);
