import { SectionHeading } from './SectionHeading';
import { achievements, education, experience } from '@/lib/site';

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="experience-title" eyebrow="Experience and achievements" title="THE ROAD SO FAR" />

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="glass rounded-3xl p-6">
          <h3 className="text-xs tracking-[0.2em] text-amber-accent uppercase">Education</h3>
          <p className="mt-4 text-xl font-semibold text-white">{education.degree}</p>
          <p className="mt-1 text-silver">{education.institution}</p>
          <p className="mt-1 text-sm text-steel">{education.period}</p>
        </article>

        <article className="glass rounded-3xl p-6 lg:col-span-2">
          <h3 className="text-xs tracking-[0.2em] text-amber-accent uppercase">Experience</h3>
          {experience.map((entry) => (
            <div key={entry.role} className="mt-4">
              <p className="text-xl font-semibold text-white">{entry.role}</p>
              <p className="mt-1 text-silver">
                {entry.organization} <span className="text-steel">· {entry.period}</span>
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-silver marker:text-amber-accent">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </article>

        <article className="glass rounded-3xl p-6 lg:col-span-3">
          <h3 className="text-xs tracking-[0.2em] text-amber-accent uppercase">Achievements and research</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {achievements.map((item) => (
              <li key={item.title} className="rounded-2xl border border-white/10 p-5">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-silver">{item.detail}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
