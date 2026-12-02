import { SectionHeading } from './SectionHeading';
import { about, education, targetRoles } from '@/lib/site';

export function AboutSection() {
  const profileItems = [
    { term: 'Education', detail: `${education.degree}, ${education.institution} (${education.period})` },
    { term: 'Technical interests', detail: about.technicalInterests },
    { term: 'Problem-solving approach', detail: about.problemSolving },
    { term: 'Career goals', detail: about.careerGoals },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="about-title" eyebrow="About" title={about.heading} />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <p className="text-lg leading-relaxed text-silver">{about.introduction}</p>

        <dl className="grid gap-4 sm:grid-cols-2">
          {profileItems.map((item) => (
            <div key={item.term} className="glass rounded-2xl p-5">
              <dt className="text-xs tracking-[0.2em] text-amber-accent uppercase">{item.term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-silver">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12">
        <h3 className="text-sm tracking-[0.2em] text-steel uppercase">Open to roles as</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {targetRoles.map((role) => (
            <li key={role} className="rounded-full border border-white/15 px-4 py-2 text-sm text-silver">
              {role}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
