import { FolderGit2, Link2, Mail, Sparkles } from 'lucide-react';
import { personalBio, contactInfo } from '@/data/portfolioData';
import { siteConfig } from '@/config/site';

export default function Footer() {
  return (
    <footer className="py-12 bg-[var(--bg-elevated)] text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-mono text-xs text-center sm:text-left">
          Copyright © {new Date().getFullYear()} {personalBio.name} | {siteConfig.designCredit}
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Link2 className="w-4 h-4" />
          </a>

          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <FolderGit2 className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${contactInfo.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href={contactInfo.devpost}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Devpost"
            className="w-9 h-9 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--text-body)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Sparkles className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
