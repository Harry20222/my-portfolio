import ProjectCard from './ProjectCard';
import { projectsData } from '@/data/portfolioData';

export default function ProjectsGrid() {
  const hasOddCount = projectsData.length % 2 === 1;

  return (
    <section id="projects" className="py-20 scroll-mt-20 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-tight mb-3">
            Projects
          </h2>
          <div className="w-16 h-0.5 bg-[var(--accent)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project, index) => (
            <div
              key={project.title}
              className={hasOddCount && index === 0 ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
