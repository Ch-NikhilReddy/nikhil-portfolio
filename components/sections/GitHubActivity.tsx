import { SectionHeading } from './SectionHeading';
import { getGitHubSummary } from '@/lib/github';

const dateFormatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export async function GitHubActivity() {
  const summary = await getGitHubSummary();

  return (
    <section id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <SectionHeading id="github-title" eyebrow="GitHub" title="RECENT ENGINEERING ACTIVITY" />

      {summary.status === 'unavailable' ? (
        <div className="glass rounded-3xl p-6">
          <p className="text-silver">{summary.reason}</p>
          <a
            href={summary.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full border border-white/20 px-4 py-2 text-sm text-silver transition hover:border-amber-accent hover:text-white"
          >
            View GitHub profile
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass rounded-3xl p-6">
            <p className="text-xs tracking-[0.2em] text-steel uppercase">Public repositories</p>
            <p className="mt-3 text-6xl font-semibold text-white">{summary.repoCount}</p>
            <a
              href={summary.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-amber-accent hover:underline"
            >
              Open GitHub profile
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="text-xs tracking-[0.2em] text-steel uppercase">Most-used languages</h3>
            <ul className="mt-4 space-y-4">
              {summary.languages.map((language) => (
                <li key={language.name}>
                  <div className="flex justify-between text-sm text-silver">
                    <span>{language.name}</span>
                    <span className="text-steel">{language.share}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-amber-accent" style={{ width: `${language.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="text-xs tracking-[0.2em] text-steel uppercase">Recently updated</h3>
            <ul className="mt-4 space-y-4">
              {summary.recent.map((repo) => (
                <li key={repo.url} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-amber-accent"
                  >
                    {repo.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="mt-1 text-sm text-silver">{repo.description ?? 'No description provided.'}</p>
                  <p className="mt-1 text-xs text-steel">
                    {repo.language ?? 'Language not set'} · {repo.stars} stars · updated{' '}
                    {dateFormatter.format(new Date(repo.updatedAt))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <p className="mt-6 text-sm text-steel">
        Contribution graphs need an authenticated GitHub request, so they are not shown here.
      </p>
    </section>
  );
}
