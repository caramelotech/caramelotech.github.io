import { LabRow, ProjectCard } from "@/components/ProjectCard";
import { z } from "zod";
import projectsData from "@/data/projects.json";
import { ProjectSchema } from "@/types/project";

const projects = z.array(ProjectSchema).parse(projectsData);

const technicalProjects = projects.filter((p) => p.category === "project");
const labProjects = projects.filter((p) => p.category === "lab");

const ProjectsSection = () => {
  return (
    <div id="projetos" className="scroll-mt-8 mt-16 md:mt-24 space-y-16 md:space-y-24">
      <div>
        <h3 className="text-2xl mb-2">Projetos técnicos</h3>
        <p className="text-muted-foreground mb-8 max-w-[60ch]">
          Aplicações e ferramentas que a comunidade tira do papel.
        </p>
        <ul className="grid md:grid-cols-2 gap-6">
          {technicalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-2xl mb-2">Caramelo Labs</h3>
        <p className="text-muted-foreground mb-8 max-w-[60ch]">
          Para aprender com a pata na massa: exercícios, exemplos práticos e anotações organizadas
          por tecnologia.
        </p>
        <ul>
          {labProjects.map((project) => (
            <LabRow key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectsSection;
