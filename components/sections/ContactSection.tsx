import { ContactForm } from './ContactForm';
import { SectionHeading } from './SectionHeading';
import { person } from '@/lib/site';

const linkClass =
  'inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-silver transition hover:border-amber-accent hover:text-white';

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="contact-title" eyebrow="Contact" title="LET'S BUILD SOMETHING GREAT" />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-lg leading-relaxed text-silver">
            I am looking for an entry-level software engineering or web development role. Send a message, or reach me
            on any of the channels below.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            <li>
              <a href={`mailto:${person.email}`} className={linkClass}>
                Email
              </a>
            </li>
            <li>
              <a href={person.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={person.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={person.resumePath} download className={linkClass}>
                Download resume
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
