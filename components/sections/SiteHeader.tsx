import { navigation, person } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
        <a href="#garage" className="w-fit font-semibold tracking-wide text-silver hover:text-white">
          {person.shortName}
        </a>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-steel">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded hover:text-silver">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
