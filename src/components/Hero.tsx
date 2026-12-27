import { ArrowDown, FileText, FolderGit2, Link2, Mail } from 'lucide-react';
import { personalBio, contactInfo } from '@/data/portfolioData';
import { MOTION_SPRING, MOTION_VIEWPORT } from '@/config/motion';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="hero" className="pt-28 sm:pt-36 pb-20 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <Reveal
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={MOTION_SPRING}
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] bg-[var(--accent-soft)] border border-[var(--accent-border)] px-3 py-1.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] status-ping" aria-hidden="true" />
                Open to co-op {personalBio.coopAvailability}
              </span>
            </Reveal>

            <Reveal
              as="h1"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...MOTION_SPRING, delay: 0.06 }}
              className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text)] tracking-tight leading-[1.08]"
            >
              Hello, I am {personalBio.name.split(' ')[0]}!
              <span className="cursor-blink text-[var(--accent)] ml-0.5" aria-hidden="true">_</span>
            </Reveal>

            <Reveal
              as="p"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MOTION_SPRING, delay: 0.12 }}
              className="font-sans text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed"
            >
              {personalBio.title}
            </Reveal>

            <Reveal
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MOTION_SPRING, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold px-5 py-3 bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] transition-colors rounded-md"
              >
                <span>Discover more</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>

              <a
                href={personalBio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold px-5 py-3 bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors rounded-md"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors rounded-md"
                >
                  <FolderGit2 className="w-4 h-4" />
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors rounded-md"
                >
                  <Link2 className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  aria-label="Email Me"
                  className="p-2.5 bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors rounded-md"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Quick Info Sidebar Card */}
          <Reveal
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...MOTION_SPRING, delay: 0.22 }}
            className="lg:col-span-5 bg-[var(--surface)] border border-[var(--border)] rounded-lg overflow-hidden shadow-[0_16px_40px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center justify-between px-5 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                Quick Info
              </span>
              <span className="font-mono text-[11px] text-[var(--accent)]">
                sys://profile
              </span>
            </div>
            <dl className="p-5 sm:p-6 space-y-3.5 text-sm">
              <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono text-[11px] text-[var(--text-muted)] uppercase shrink-0">Name</dt>
                <dd className="font-sans font-semibold text-[var(--text)] text-right">{personalBio.name}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono text-[11px] text-[var(--text-muted)] uppercase shrink-0">School</dt>
                <dd className="font-sans text-[var(--text-body)] text-right">{personalBio.university}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono text-[11px] text-[var(--text-muted)] uppercase shrink-0">Class / Year</dt>
                <dd className="font-sans text-[var(--text-body)] text-right">{personalBio.year}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono text-[11px] text-[var(--text-muted)] uppercase shrink-0">Major</dt>
                <dd className="font-sans text-[var(--text-body)] text-right">{personalBio.major}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[11px] text-[var(--text-muted)] uppercase shrink-0">GPA</dt>
                <dd className="font-mono text-xs font-bold text-[var(--accent)] bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2 py-0.5 rounded">
                  {personalBio.gpa.toFixed(2)} / 4.00
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* About Me */}
        <div id="about" className="pt-16 scroll-mt-24">
          <Reveal
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={MOTION_VIEWPORT}
            transition={MOTION_SPRING}
            className="bg-[var(--surface)]/90 border border-[var(--border)] rounded-lg p-6 sm:p-8 space-y-4"
          >
            <div className="space-y-2 pb-2 border-b border-[var(--border-subtle)]">
              <h2 className="font-mono text-2xl font-bold text-[var(--text)] tracking-tight">
                About Me
              </h2>
            </div>
            <p className="font-sans text-base text-[var(--text-body)] leading-relaxed">
              {personalBio.bioParagraph1}
            </p>
            <p className="font-sans text-base text-[var(--text-body)] leading-relaxed">
              {personalBio.bioParagraph2}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
