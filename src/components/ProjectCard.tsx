import { ExternalLink } from 'lucide-react';
import { Project } from '@/data/portfolioData';
import InteractiveCard from './InteractiveCard';

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <InteractiveCard
      index={index}
      className="bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] rounded-lg p-6 shadow-[0_10px_28px_-18px_rgba(0,0,0,0.75)] hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.9)]"
    >
      <div>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
          <h3 className="font-mono text-xl font-bold text-[var(--text)]">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider shrink-0">
            {project.timeframe}
          </span>
        </div>

        {project.subtitle && (
          <p className="font-sans text-sm font-medium text-[var(--text-body)] mb-3">
            {project.subtitle}
          </p>
        )}

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-hover)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed mb-4">
          {project.description}
        </p>

        <ul className="space-y-1.5 text-sm font-sans text-[var(--text-body)] leading-relaxed mb-5">
          {project.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono text-[var(--accent)] mt-0.5">›</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-col gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--text-body)]">Stack: </span>
          {project.techStack.join(' · ')}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold transition-colors"
            >
              <span>View repository</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold transition-colors"
            >
              <span>View website</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.devpostUrl && (
            <a
              href={project.devpostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold transition-colors"
            >
              <span>View Devpost</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold transition-colors"
            >
              <span>View demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </InteractiveCard>
  );
}
