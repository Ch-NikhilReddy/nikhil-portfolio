'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState, useSyncExternalStore } from 'react';
import { CarControls } from './CarControls';
import { CarErrorBoundary } from './CarErrorBoundary';
import { IntroOverlay } from './IntroOverlay';
import { PartInfoCard } from './PartInfoCard';
import { StaticCarFallback } from './StaticCarFallback';
import type { CarPartId } from '@/lib/car-parts';
import { findCarPart } from '@/lib/car-parts';
import { useEngineSound } from '@/lib/use-engine-sound';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import { supportsWebGL } from '@/lib/webgl';

const CarScene = dynamic(() => import('./CarScene').then((module) => module.CarScene), {
  ssr: false,
  loading: () => (
    <div role="status" className="absolute inset-0 flex items-center justify-center text-sm tracking-widest text-steel uppercase">
      Loading the 3D garage
    </div>
  ),
});

const subscribeNever = () => () => {};
const assumeWebGL = () => true;

export function CarExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [explodeRequested, setExplodeRequested] = useState(true);
  const [resetToken, setResetToken] = useState(0);
  const [skipToken, setSkipToken] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [hoveredPartId, setHoveredPartId] = useState<CarPartId | null>(null);
  const [selectedPartId, setSelectedPartId] = useState<CarPartId | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const webGLAvailable = useSyncExternalStore(subscribeNever, supportsWebGL, assumeWebGL);

  const introVisible = !reducedMotion && !introDone;
  const introComplete = reducedMotion || introDone;
  const activePart = findCarPart(selectedPartId ?? hoveredPartId);

  useEngineSound(soundOn && introVisible);

  const completeIntro = useCallback(() => setIntroDone(true), []);

  const skipIntro = useCallback(() => {
    setIntroDone(true);
    setSkipToken((count) => count + 1);
  }, []);

  const toggleSelectedPart = useCallback((id: CarPartId) => {
    setSelectedPartId((current) => (current === id ? null : id));
  }, []);

  return (
    <section
      id="garage"
      aria-labelledby="garage-title"
      className="relative isolate h-svh min-h-[560px] w-full overflow-hidden bg-ink"
    >
      <h1 id="garage-title" className="sr-only">
        Nikhil Reddy Chittepu, software developer
      </h1>

      {webGLAvailable ? (
        <CarErrorBoundary fallback={<StaticCarFallback />}>
          <CarScene
            skipToken={skipToken}
            resetToken={resetToken}
            explodeRequested={explodeRequested}
            reducedMotion={reducedMotion}
            activePartId={selectedPartId ?? hoveredPartId}
            onIntroComplete={completeIntro}
            onHover={setHoveredPartId}
            onSelect={toggleSelectedPart}
          />
        </CarErrorBoundary>
      ) : (
        <StaticCarFallback />
      )}

      {introVisible && <IntroOverlay onSkip={skipIntro} />}

      {introComplete && activePart && <PartInfoCard key={activePart.id} part={activePart} />}

      <CarControls
        explodeRequested={explodeRequested}
        soundOn={soundOn}
        activePartId={selectedPartId}
        onToggleExplode={() => setExplodeRequested((current) => !current)}
        onResetView={() => setResetToken((count) => count + 1)}
        onToggleSound={() => setSoundOn((current) => !current)}
        onSelectPart={toggleSelectedPart}
      />
    </section>
  );
}
