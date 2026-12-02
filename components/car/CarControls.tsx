'use client';

import { CAR_PARTS } from '@/lib/car-parts';
import type { CarPartId } from '@/lib/car-parts';

type CarControlsProps = {
  explodeRequested: boolean;
  soundOn: boolean;
  activePartId: CarPartId | null;
  onToggleExplode: () => void;
  onResetView: () => void;
  onToggleSound: () => void;
  onSelectPart: (id: CarPartId) => void;
};

const controlClass =
  'rounded-full px-4 py-2 text-xs font-medium tracking-[0.2em] text-silver uppercase transition hover:bg-white/10 hover:text-white';

export function CarControls({
  explodeRequested,
  soundOn,
  activePartId,
  onToggleExplode,
  onResetView,
  onToggleSound,
  onSelectPart,
}: CarControlsProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-5">
      <div role="toolbar" aria-label="Car controls" className="glass pointer-events-auto flex flex-wrap justify-center gap-1 rounded-full p-1.5">
        <button type="button" onClick={onToggleExplode} className={controlClass}>
          {explodeRequested ? 'Reassemble' : 'Explode'}
        </button>
        <button type="button" onClick={onResetView} className={controlClass}>
          Reset view
        </button>
        <button type="button" aria-pressed={soundOn} onClick={onToggleSound} className={controlClass}>
          Engine sound {soundOn ? 'on' : 'off'}
        </button>
        <a href="#skills" className={`${controlClass} bg-amber-accent text-ink hover:bg-amber-accent hover:text-ink`}>
          [ EXPLORE MY SKILLS ]
        </a>
      </div>

      <nav aria-label="Car parts" className="pointer-events-auto flex max-w-full gap-2 overflow-x-auto pb-1">
        {CAR_PARTS.map((part) => {
          const selected = part.id === activePartId;
          return (
            <button
              key={part.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectPart(part.id)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs transition ${
                selected
                  ? 'border-amber-accent bg-amber-accent/15 text-white'
                  : 'border-white/15 bg-ink/60 text-steel hover:text-silver'
              }`}
            >
              {part.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
