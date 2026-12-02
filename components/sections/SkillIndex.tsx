import { SectionHeading } from './SectionHeading';
import { CAR_PARTS } from '@/lib/car-parts';

export function SkillIndex() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="skills-title" eyebrow="Skills" title="EVERY PART HAS A PURPOSE" />
      <p className="-mt-6 mb-12 max-w-2xl text-silver">
        Each part of the car maps to a area of my work. Levels mean: Project-proven (used in my projects), Working
        knowledge (used regularly), and Foundational (studied, not yet a project focus).
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAR_PARTS.map((part) => (
          <article key={part.id} className="glass rounded-2xl p-5">
            <p className="text-xs tracking-[0.2em] text-amber-accent uppercase">{part.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{part.name}</h3>
            <ul className="mt-4 space-y-2">
              {part.skills.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-silver">{skill.name}</span>
                  <span className="text-xs text-steel">{skill.level}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
