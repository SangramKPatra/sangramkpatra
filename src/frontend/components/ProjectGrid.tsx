import { content } from "../content/schema";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section id="work" className="py-[var(--space-4xl)] bg-ink-900" aria-labelledby="work-heading">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <h2 id="work-heading" className="font-display font-bold uppercase tracking-wider text-paper mb-[var(--space-2xl)] text-[28px]">
          THINGS I&apos;VE WORKED ON
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Projects">
          {content.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
