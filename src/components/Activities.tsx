import { GraduationCap, Users, Code, Compass, ExternalLink } from 'lucide-react';
import { educationList, extracurricularsList } from '@/data/portfolioData';
import { MOTION_SPRING, MOTION_VIEWPORT } from '@/config/motion';
import Reveal from './Reveal';

export default function Activities({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* SECTION 1: MY EDUCATION */}
      <section id="education" className="py-20 scroll-mt-20 border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-tight mb-3">
              My Education
            </h2>
            <div className="w-16 h-0.5 bg-[var(--accent)]" />
          </div>

          <div className="relative border-l-2 border-[var(--border)] ml-3 sm:ml-4 pl-6 sm:pl-10 space-y-8">
            {educationList.map((edu, idx) => (
              <Reveal
                key={idx}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ ...MOTION_SPRING, delay: idx * 0.08 }}
                className="relative"
              >
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--accent)] border-2 border-[var(--bg)] shadow-sm" />

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="font-mono text-xl font-bold text-[var(--text)]">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                      {edu.period}
                    </span>
                  </div>

                  <p className="font-sans text-sm font-semibold text-[var(--accent)] mb-4">
                    {edu.degree}
                  </p>

                  <div className="font-sans text-sm text-[var(--text-body)] space-y-1.5 mb-4">
                    <p><span className="font-mono text-[11px] uppercase text-[var(--text-muted)] font-semibold">Major:</span> {edu.major}</p>
                    {edu.minorOrSpecialization && (
                      <p><span className="font-mono text-[11px] uppercase text-[var(--text-muted)] font-semibold">Specialization:</span> {edu.minorOrSpecialization}</p>
                    )}
                    {edu.gpa && (
                      <p><span className="font-mono text-[11px] uppercase text-[var(--text-muted)] font-semibold">GPA:</span> <span className="font-mono font-bold text-[var(--text)]">{edu.gpa.toFixed(2)} / 4.00</span></p>
                    )}
                  </div>

                  {edu.description && (
                    <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                      {edu.description}
                    </p>
                  )}

                  {edu.coursework.length > 0 && (
                    <div className="mb-4">
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)] font-bold mb-2">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="skill-chip font-mono text-xs px-2.5 py-1 rounded bg-[var(--bg)] border border-[var(--border)] text-[var(--text-body)] hover:border-[var(--accent-border)] hover:text-[var(--accent-hover)]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.awardsAndScholarships.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)] font-bold mb-2">
                        Honors & Awards
                      </p>
                      <p className="font-sans text-sm text-[var(--text-body)]">
                        {edu.awardsAndScholarships.join(' • ')}
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECTS */}
      {children}

      {/* SECTION 3: EXPERIENCE & LEADERSHIP */}
      <section id="extracurriculars" className="py-20 scroll-mt-20 border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-tight mb-3">
              Experience &amp; Leadership
            </h2>
            <div className="w-16 h-0.5 bg-[var(--accent)]" />
          </div>

          <div className="space-y-12">
            {extracurricularsList.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <Reveal
                  key={idx}
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ ...MOTION_SPRING, delay: idx * 0.06 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center"
                >
                  <div className={`md:col-span-5 w-full ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-8 aspect-video flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center mb-3">
                        {item.iconName === 'Users' && <Users className="w-7 h-7 text-[var(--accent)]" />}
                        {item.iconName === 'GraduationCap' && <GraduationCap className="w-7 h-7 text-[var(--accent)]" />}
                        {item.iconName === 'Code' && <Code className="w-7 h-7 text-[var(--accent)]" />}
                        {item.iconName === 'Compass' && <Compass className="w-7 h-7 text-[var(--accent)]" />}
                      </div>
                      <span className="font-mono text-xs uppercase text-[var(--text-muted)] font-semibold tracking-wider">
                        {item.organization}
                      </span>
                    </div>
                  </div>

                  <div className={`md:col-span-7 space-y-3 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-mono text-xl font-bold text-[var(--text)]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                        {item.period}
                      </span>
                    </div>

                    <p className="font-sans text-sm font-medium text-[var(--accent)]">
                      {item.role !== item.title && `${item.role} | `}
                      {item.organization}
                      {item.location && ` | ${item.location}`}
                    </p>

                    {item.description && (
                      <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    <ul className="space-y-1.5 font-sans text-sm text-[var(--text-body)]">
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="font-mono text-[var(--accent)] mt-0.5">›</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {item.projectUrl && (
                      <a
                        href={item.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] font-semibold transition-colors pt-1"
                      >
                        <span>{item.projectUrlLabel || 'View project'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
