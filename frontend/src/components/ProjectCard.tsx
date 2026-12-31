import { motion } from "framer-motion";
import { Project } from "../content/schema";
import SafeImage from "./SafeImage";
import Tag from "./Tag";

interface ProjectCardProps {
  project: Project;
}

const linkIconMap: Record<string, React.ReactNode> = {
  "Live demo": (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  Source: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  default: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-ink-800 border border-line rounded-[var(--radius-card)] overflow-hidden transition-all duration-[var(--duration-card)] hover:border-signal hover:-translate-y-1 hover:shadow-[var(--shadow-panel)]">
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <SafeImage
            src={`/images/${project.image}`}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-display font-semibold text-paper text-xl mb-3 group-hover:text-signal transition-colors">
          {project.title}
        </h3>
        <p className="text-paper-dim mb-4 leading-relaxed line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies">
          {project.tags.map((tag) => (
            <Tag key={tag} variant="project" className="group-hover:bg-signal/14 transition-colors">
              {tag}
            </Tag>
          ))}
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-line">
          {project.links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper-dim hover:text-signal transition-colors p-1 rounded-lg hover:bg-ink-900"
              aria-label={link.label}
            >
              {linkIconMap[link.label] || linkIconMap.default}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
