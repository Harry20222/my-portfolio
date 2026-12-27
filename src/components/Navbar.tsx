'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { personalBio } from '@/data/portfolioData';
import { siteConfig } from '@/config/site';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div
          className={`w-full md:w-auto flex items-center justify-between md:justify-center gap-4 lg:gap-6 px-4 sm:px-5 py-2.5 rounded-full border backdrop-blur-md transition-all duration-300 ${
            isScrolled
              ? 'bg-[var(--surface)]/95 border-[var(--border)] shadow-[0_14px_36px_-14px_rgba(0,0,0,0.8)]'
              : 'bg-[var(--surface)]/80 border-[var(--border)]/80 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.65)]'
          }`}
        >
          <a
            href="#hero"
            className="font-mono text-sm font-bold tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0 status-ping" aria-hidden="true" />
            <span className="hidden lg:inline">{personalBio.name}</span>
            <span className="lg:hidden">{personalBio.name.split(' ')[0]}</span>
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-5">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
            <a
              href={personalBio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-wider font-semibold px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              Resume
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[var(--text-body)] hover:text-[var(--text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] rounded-full"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              className="md:hidden w-full mt-2 overflow-hidden bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border)] rounded-lg shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]"
            >
              <div className="flex flex-col gap-1 p-3">
                {siteConfig.navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono text-xs uppercase tracking-wider text-[var(--text-body)] hover:text-[var(--accent)] hover:bg-[var(--surface-hover)] px-3 py-2 rounded-md transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href={personalBio.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xs uppercase tracking-wider font-semibold text-center py-2.5 mt-2 rounded-md bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
