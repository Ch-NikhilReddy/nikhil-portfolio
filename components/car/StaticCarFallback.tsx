export function StaticCarFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-xs tracking-[0.3em] text-amber-accent uppercase">3D view unavailable</p>
      <h2 className="text-3xl font-semibold text-white sm:text-5xl">HELLO, I&apos;M NIKHIL REDDY</h2>
      <p className="max-w-md text-silver">
        This browser cannot show the interactive 3D garage. You can still explore every skill and project below.
      </p>
      <a
        href="#skills"
        className="rounded-full border border-white/20 px-5 py-2 text-xs tracking-[0.25em] text-silver uppercase transition hover:border-amber-accent hover:text-white"
      >
        [ EXPLORE MY SKILLS ]
      </a>
    </div>
  );
}
