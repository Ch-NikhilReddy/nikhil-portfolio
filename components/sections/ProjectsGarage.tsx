import { SectionHeading } from './SectionHeading';
import { projects } from '@/lib/site';
import type { Project } from '@/lib/site';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accentClass = project.accent === 'amber' ? 'text-amber-accent' : 'text-silver';

  return (
    <article className="glass flex flex-col rounded-3xl p-6">
      <div aria-hidden="true" className="flex h-36 flex-col justify-between rounded-2xl border border-white/10 bg-charcoal p-5">
        <span className="text-xs tracking-[0.3em] text-steel uppercase">{project.tagline}</span>
        <span className={`self-end text-6xl font-semibold ${accentClass} opacity-40`}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-silver">{project.description}</p>

      <div className="mt-5">
        <h4 className="text-xs tracking-[0.2em] text-steel uppercase">Key features</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-silver marker:text-amber-accent">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs text-silver">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/20 px-4 py-2 text-sm text-silver transition hover:border-amber-accent hover:text-white"
        >
          GitHub repository
          <span className="sr-only"> for {project.title} (opens in a new tab)</span>
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-accent px-4 py-2 text-sm font-medium text-ink transition hover:brightness-110"
          >
            Live demo
            <span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        ) : (
          <span className="rounded-full px-4 py-2 text-sm text-steel">No live demo published</span>
        )}
      </div>
    </article>
  );
}

export function ProjectsGarage() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="projects-title" eyebrow="Project garage" title="SELECTED BUILDS" />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
