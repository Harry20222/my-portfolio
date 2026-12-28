'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(false);

    const form = e.currentTarget;
    try {
      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setSubmitted(true);
        setSubmitError(false);
        form.reset();
      } else {
        setSubmitted(false);
        setSubmitError(true);
      }
    } catch {
      setSubmitted(false);
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:col-span-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg p-6 sm:p-8">
      {submitted && (
        <div className="text-center py-12 space-y-3" role="status">
          <CheckCircle2 className="w-12 h-12 text-[var(--accent)] mx-auto" />
          <h3 className="font-mono text-xl font-bold text-[var(--text)]">Message Sent!</h3>
          <p className="font-sans text-sm text-[var(--text-muted)]">
            Thanks for reaching out. I&apos;ll get back to you as soon as possible.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="font-mono text-xs uppercase tracking-wider mt-4 px-4 py-2 border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors rounded-md"
          >
            Send another message
          </button>
        </div>
      )}

      {submitError && (
        <div className="text-center py-12 space-y-3" role="alert">
          <div className="w-12 h-12 rounded-full bg-rose-950/60 border border-rose-500/40 text-rose-400 mx-auto flex items-center justify-center font-mono text-lg font-bold">
            !
          </div>
          <h3 className="font-mono text-xl font-bold text-[var(--text)]">Something went wrong</h3>
          <p className="font-sans text-sm text-[var(--text-muted)]">
            The form couldn&apos;t be submitted right now. Please try again or reach out directly by email.
          </p>
          <button
            type="button"
            onClick={() => setSubmitError(false)}
            className="font-mono text-xs uppercase tracking-wider mt-4 px-4 py-2 border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors rounded-md"
          >
            Try again
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={submitted || submitError ? 'hidden' : 'space-y-4'}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block font-mono text-[11px] font-bold text-[var(--text-muted)] uppercase mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Jane Doe"
              className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] placeholder-[#6e7681] font-sans text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-mono text-[11px] font-bold text-[var(--text-muted)] uppercase mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="jane@example.com"
              className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] placeholder-[#6e7681] font-sans text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block font-mono text-[11px] font-bold text-[var(--text-muted)] uppercase mb-1.5">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            placeholder="Project Inquiry / Opportunity"
            className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] placeholder-[#6e7681] font-sans text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="message" className="block font-mono text-[11px] font-bold text-[var(--text-muted)] uppercase mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Hi Harry, I'd like to get in touch regarding..."
            className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] placeholder-[#6e7681] font-sans text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto font-mono text-xs uppercase tracking-widest font-semibold bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 px-6 py-3 transition-colors rounded-md flex items-center justify-center gap-2"
        >
          {loading ? 'Sending...' : 'SEND MESSAGE'}
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
