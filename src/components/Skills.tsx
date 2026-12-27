import { skillCategories } from '@/data/portfolioData';
import { MOTION_SPRING, MOTION_VIEWPORT } from '@/config/motion';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="py-20 scroll-mt-20 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-tight mb-3">
            Technical Skills & Toolkit
          </h2>
          <div className="w-16 h-0.5 bg-[var(--accent)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <Reveal
              key={cat.category}
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ ...MOTION_SPRING, delay: idx * 0.07 }}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-6"
            >
              <h3 className="font-mono text-base font-bold text-[var(--text)] mb-4 pb-2.5 border-b border-[var(--border-subtle)]">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`skill-chip font-mono text-xs px-2.5 py-1 rounded border ${
                      skill.highlight
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent-hover)] font-semibold'
                        : 'bg-[var(--bg)] border-[var(--border)] text-[var(--text-body)] hover:border-[var(--accent-border)] hover:text-[var(--accent-hover)]'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
