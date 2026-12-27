import { Mail, Phone, Link2, FolderGit2, MapPin } from 'lucide-react';
import { contactInfo } from '@/data/portfolioData';
import { formatDisplayUrl } from '@/lib/formatUrl';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-tight mb-2">
            Get in touch
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
            If you want to contact me, fill out the following form and I will do my best to get back to you as soon as I can!
          </p>
          <div className="w-16 h-0.5 bg-[var(--accent)] mt-3 mx-auto sm:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Contact Details Box */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-6">
              <h3 className="font-mono text-base font-bold text-[var(--text)] mb-4 pb-2.5 border-b border-[var(--border-subtle)]">
                Contact Details
              </h3>
              <div className="space-y-4 font-sans text-sm">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-[var(--text-body)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span className="break-all">{contactInfo.email}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 text-[var(--text-body)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>{contactInfo.phone}</span>
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[var(--text-body)] hover:text-[var(--accent)] transition-colors"
                >
                  <Link2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span className="break-all">{formatDisplayUrl(contactInfo.linkedin)}</span>
                </a>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[var(--text-body)] hover:text-[var(--accent)] transition-colors"
                >
                  <FolderGit2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span className="break-all">{formatDisplayUrl(contactInfo.github)}</span>
                </a>
                <div className="flex items-center gap-3 text-[var(--text-muted)]">
                  <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  <span>{contactInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
