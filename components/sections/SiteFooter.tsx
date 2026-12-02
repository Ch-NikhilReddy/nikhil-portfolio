import { person } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {person.name}. Built with Next.js, React Three Fiber and Tailwind CSS.
        </p>
        <a href={person.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-silver">
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
}
