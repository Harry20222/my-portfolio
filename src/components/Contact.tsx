import { Mail, Link2, FolderGit2, MapPin } from 'lucide-react';
import { contactInfo } from '@/data/portfolioData';
import { formatDisplayUrl } from '@/lib/formatUrl';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#f0f6ff]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-2">
            Get in touch
          </h2>
          <p className="font-serif text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
            If you want to contact me, fill out the following form and I will do my best to get back to you as soon as I can!
          </p>
          <div className="w-16 h-0.5 bg-neutral-800 mt-3 mx-auto sm:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Details Box */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
              <h3 className="font-mono text-base font-bold text-neutral-900 mb-4 pb-2 border-b border-neutral-100">
                Contact Details
              </h3>
              <div className="space-y-4 font-serif text-sm">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-neutral-700 hover:text-neutral-900 transition-colors"
                >
                  <Mail className="w-4 h-4 text-neutral-800" />
                  <span>{contactInfo.email}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 text-neutral-700 hover:text-neutral-900 transition-colors"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">Phone:</span>
                  <span>{contactInfo.phone}</span>
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-700 hover:text-neutral-900 transition-colors"
                >
                  <Link2 className="w-4 h-4 text-neutral-800" />
                  <span>{formatDisplayUrl(contactInfo.linkedin)}</span>
                </a>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-700 hover:text-neutral-900 transition-colors"
                >
                  <FolderGit2 className="w-4 h-4 text-neutral-800" />
                  <span>{formatDisplayUrl(contactInfo.github)}</span>
                </a>
                <div className="flex items-center gap-3 text-neutral-600">
                  <MapPin className="w-4 h-4 text-neutral-800" />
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
