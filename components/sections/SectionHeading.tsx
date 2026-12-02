type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
};

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="text-xs font-medium tracking-[0.3em] text-amber-accent uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
