import { ProjectCard } from './ProjectCard';

interface Project {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  cover: string;
}

interface ProjectGridProps {
  projects: Project[];
  limit?: number;
}

export function ProjectGrid({ projects, limit }: ProjectGridProps) {
  const displayProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayProjects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} />
      ))}
    </div>
  );
}
