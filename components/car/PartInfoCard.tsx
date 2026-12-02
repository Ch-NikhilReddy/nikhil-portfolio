import type { CarPart } from '@/lib/car-parts';

type PartInfoCardProps = {
  part: CarPart;
};

export function PartInfoCard({ part }: PartInfoCardProps) {
  return (
    <aside
      aria-live="polite"
      aria-label={`${part.name} details`}
      className="card-in glass pointer-events-none absolute inset-x-4 bottom-44 z-10 rounded-2xl p-5 sm:inset-x-auto sm:bottom-28 sm:left-6 sm:max-w-sm"
    >
      <p className="text-xs tracking-[0.3em] text-amber-accent uppercase">{part.category}</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">{part.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-silver">{part.description}</p>
      <ul className="mt-4 space-y-2">
        {part.skills.map((skill) => (
          <li key={skill.name} className="flex items-center justify-between gap-4 text-sm">
            <span className="text-silver">{skill.name}</span>
            <span className="text-xs text-steel">{skill.level}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
