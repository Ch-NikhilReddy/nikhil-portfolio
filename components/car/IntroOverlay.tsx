type IntroOverlayProps = {
  onSkip: () => void;
};

export function IntroOverlay({ onSkip }: IntroOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-6 pt-28 text-center sm:pt-32">
      <p className="card-in text-3xl font-semibold tracking-tight text-white sm:text-6xl">
        {"HELLO, I'M NIKHIL REDDY"}
      </p>
      <p className="card-in mt-4 text-xs tracking-[0.3em] text-steel uppercase sm:text-sm">
        BUILDING DIGITAL EXPERIENCES WITH CODE.
      </p>
      <button
        type="button"
        onClick={onSkip}
        className="pointer-events-auto mt-8 rounded-full border border-white/20 bg-ink/60 px-5 py-2 text-xs font-medium tracking-[0.25em] text-silver uppercase backdrop-blur transition hover:border-amber-accent hover:text-white"
      >
        Skip intro
      </button>
    </div>
  );
}
