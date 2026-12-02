const GITHUB_API = 'https://api.github.com';
const REVALIDATE_SECONDS = 3600;

export const GITHUB_USERNAME = 'Ch-NikhilReddy';

export type RepoSummary = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export type LanguageShare = { name: string; share: number };

export type GitHubSummary =
  | {
      status: 'ok';
      username: string;
      profileUrl: string;
      repoCount: number;
      languages: LanguageShare[];
      recent: RepoSummary[];
    }
  | { status: 'unavailable'; username: string; profileUrl: string; reason: string };

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

/**
 * Loads public repository data on the server. Unauthenticated GitHub requests are limited,
 * so responses are cached for an hour and failures degrade to a profile link instead of
 * breaking the page.
 */
export async function getGitHubSummary(): Promise<GitHubSummary> {
  const username = GITHUB_USERNAME;
  const profileUrl = `https://github.com/${username}`;

  try {
    const response = await fetch(
      `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        next: { revalidate: REVALIDATE_SECONDS },
      },
    );

    if (!response.ok) {
      const rateLimited = response.status === 403 || response.status === 429;
      return {
        status: 'unavailable',
        username,
        profileUrl,
        reason: rateLimited
          ? 'GitHub rate limit reached. Showing the profile link instead.'
          : `GitHub returned an unexpected response (${response.status}).`,
      };
    }

    const repos = (await response.json()) as ApiRepo[];
    const ownRepos = repos.filter((repo) => !repo.fork && !repo.archived);

    const languageCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }
    const languageTotal = [...languageCounts.values()].reduce((sum, count) => sum + count, 0);
    const languages = [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        share: languageTotal ? Math.round((count / languageTotal) * 100) : 0,
      }));

    const recent = [...ownRepos]
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        updatedAt: repo.pushed_at,
      }));

    return { status: 'ok', username, profileUrl, repoCount: ownRepos.length, languages, recent };
  } catch {
    return {
      status: 'unavailable',
      username,
      profileUrl,
      reason: 'GitHub could not be reached right now.',
    };
  }
}
