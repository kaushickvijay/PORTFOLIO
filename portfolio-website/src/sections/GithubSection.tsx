import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  Code2,
  FolderGit2,
  GitFork,
  Github,
  LineChart,
  Link2,
  Loader2,
  Star,
  Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

type GithubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
};

type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
};

type GithubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: { ref_type?: string; action?: string };
};

type GithubState = {
  loading: boolean;
  error: string | null;
  user: GithubUser | null;
  repos: GithubRepo[];
  events: GithubEvent[];
};

const LANGUAGE_COLORS: Record<string, string> = {
  C: '#60a5fa',
  'C++': '#818cf8',
  Java: '#f59e0b',
  Python: '#34d399',
  HTML: '#fb923c',
  CSS: '#38bdf8',
  JavaScript: '#facc15',
  TypeScript: '#3b82f6',
  'Jupyter Notebook': '#fb923c',
  Shell: '#a3e635',
  CSharp: '#a78bfa',
  Go: '#22d3ee',
  Rust: '#f97316',
};

const EMPTY_STATE: GithubState = {
  loading: false,
  error: null,
  user: null,
  repos: [],
  events: [],
};

function timeAgo(dateString: string) {
  const then = new Date(dateString).getTime();
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function describeEvent(event: GithubEvent) {
  const repo = event.repo.name;
  switch (event.type) {
    case 'PushEvent':
      return `Pushed commits to ${repo}`;
    case 'PullRequestEvent':
      return `Pull request ${event.payload?.action ?? 'activity'} in ${repo}`;
    case 'IssuesEvent':
      return `Issue ${event.payload?.action ?? 'activity'} in ${repo}`;
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type ?? 'item'} in ${repo}`;
    case 'WatchEvent':
      return `Starred ${repo}`;
    case 'ForkEvent':
      return `Forked ${repo}`;
    default:
      return `${event.type.replace(/Event$/, '')} activity in ${repo}`;
  }
}

const features = [
  { icon: FolderGit2, label: 'Public repositories', note: 'Latest projects with descriptions and links.' },
  { icon: LineChart, label: 'Contribution activity', note: 'Recent public GitHub activity.' },
  { icon: Code2, label: 'Programming languages', note: 'Languages used across your repositories.' },
  { icon: Link2, label: 'Profile link', note: 'A direct link to your GitHub profile.' },
];

export function GithubSection() {
  const username = profile.githubUsername.trim();
  const [state, setState] = useState<GithubState>(EMPTY_STATE);

  useEffect(() => {
    if (!username) {
      setState(EMPTY_STATE);
      return;
    }

    const controller = new AbortController();
    setState({ ...EMPTY_STATE, loading: true });

    const load = async () => {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [userRes, repoRes, eventRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
            { headers, signal: controller.signal },
          ),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`,
            { headers, signal: controller.signal },
          ).catch(() => null),
        ]);

        if (!userRes.ok || !repoRes.ok) {
          const limited = userRes.status === 403 || repoRes.status === 403 || userRes.status === 429;
          throw new Error(
            limited
              ? 'GitHub’s public request limit was reached. Please open the GitHub profile directly for now.'
              : 'GitHub data could not be loaded right now.',
          );
        }

        const user = (await userRes.json()) as GithubUser;
        const repos = (await repoRes.json()) as GithubRepo[];
        const events = eventRes && eventRes.ok ? ((await eventRes.json()) as GithubEvent[]) : [];

        if (!controller.signal.aborted) {
          setState({ loading: false, error: null, user, repos, events });
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        const message =
          error instanceof Error && error.name !== 'AbortError'
            ? error.message
            : 'GitHub data could not be loaded right now.';
        setState({ ...EMPTY_STATE, error: message });
      }
    };

    void load();
    return () => controller.abort();
  }, [username]);

  const profileUrl = username ? `https://github.com/${encodeURIComponent(username)}` : '';

  const topRepos = useMemo(
    () =>
      [...state.repos]
        .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
        .slice(0, 6),
    [state.repos],
  );

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    state.repos
      .filter((repo) => !repo.fork && repo.language)
      .forEach((repo) => {
        const language = repo.language as string;
        counts.set(language, (counts.get(language) ?? 0) + 1);
      });
    const total = Array.from(counts.values()).reduce((sum, value) => sum + value, 0);
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        share: total > 0 ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[name] ?? 'rgb(var(--accent))',
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [state.repos]);

  const recentEvents = useMemo(() => state.events.slice(0, 5), [state.events]);

  return (
    <section id="github" className="relative pb-14 sm:pb-16 lg:pb-20">
      <div className="container-x">
        <SectionHeading
          index="09"
          eyebrow="GitHub"
          title={
            username ? (
              <>
                Code, openly <span className="text-gradient">shared.</span>
              </>
            ) : (
              <>
                Code will <span className="text-gradient">live here.</span>
              </>
            )
          }
          description={
            username
              ? 'Live data from GitHub: public repositories, languages and recent activity.'
              : 'My GitHub profile is not configured yet. Once a username is added, this section turns on automatically and shows only real GitHub data.'
          }
        />

        {!username && (
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div className="card-base relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-9">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 0% 0%, rgb(var(--accent) / 0.2), transparent 55%), radial-gradient(ellipse at 100% 100%, rgb(var(--accent-2) / 0.14), transparent 55%)',
                  }}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <span className="icon-tile h-14 w-14 text-text">
                      <Github className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent2">
                        Status
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em]">
                        GitHub profile coming soon
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                    My GitHub username is not available yet. When it is added, this space will show my
                    real repositories, the languages I use, recent contribution activity and a link to
                    my profile.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="chip">No placeholder statistics</span>
                    <span className="chip">Real data only</span>
                  </div>
                </div>

                <div className="relative mt-8 border-t border-line/10 pt-6">
                  <button type="button" disabled className="btn btn-ghost btn-sm">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub profile — to be added
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-base h-full p-5 sm:p-7">
                <p className="font-display text-sm font-semibold tracking-tight">What will appear here</p>
                <ul className="mt-5 space-y-3">
                  {features.map((feature) => (
                    <li
                      key={feature.label}
                      className="flex items-start gap-3 rounded-2xl border border-line/[0.07] bg-surface2/40 p-4"
                    >
                      <span className="icon-tile h-10 w-10 text-accent2">
                        <feature.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-text">{feature.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">{feature.note}</p>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                        Later
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )}

        {username && state.loading && (
          <div className="card-base mt-10 flex items-center gap-3 p-6 text-sm text-muted" role="status">
            <Loader2 className="h-4 w-4 animate-spin text-accent2" aria-hidden="true" />
            Loading real GitHub data for @{username}…
          </div>
        )}

        {username && !state.loading && state.error && (
          <div className="card-base mt-10 p-6 sm:p-8" role="alert">
            <div className="flex items-start gap-3">
              <span className="icon-tile h-10 w-10 text-amber-500 dark:text-amber-300">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-tight">GitHub data is unavailable</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{state.error}</p>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm mt-4"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Open GitHub profile
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        {username && !state.loading && !state.error && state.user && (
          <div className="mt-10 space-y-5">
            {/* Profile summary */}
            <Reveal>
              <div className="card-base flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-start gap-4">
                  <img
                    src={state.user.avatar_url}
                    alt={`GitHub avatar of ${state.user.login}`}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-line/10 object-cover sm:h-20 sm:w-20"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {state.user.name || state.user.login}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-accent2">@{state.user.login}</p>
                    {state.user.bio && (
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{state.user.bio}</p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <FolderGit2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {state.user.public_repos} public repositories
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                        {state.user.followers} followers
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href={state.user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm shrink-0 self-start sm:self-center"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View GitHub profile
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Repositories */}
              <Reveal>
                <div className="card-base h-full p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                      Recent public repositories
                    </h3>
                    <span className="chip">{state.repos.length} total</span>
                  </div>
                  {topRepos.length === 0 ? (
                    <p className="mt-6 text-sm text-muted">No public repositories were found yet.</p>
                  ) : (
                    <ul className="mt-5 space-y-3">
                      {topRepos.map((repo) => (
                        <li key={repo.id}>
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block rounded-2xl border border-line/[0.07] bg-surface2/40 p-4 transition duration-300 hover:border-accent/35 hover:bg-surface2/75"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="break-words font-mono text-sm font-medium text-text transition-colors group-hover:text-accent2">
                                {repo.name}
                              </span>
                              <ArrowUpRight
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent2"
                                aria-hidden="true"
                              />
                            </div>
                            {repo.description && (
                              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
                                {repo.description}
                              </p>
                            )}
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted">
                              {repo.language && (
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ background: LANGUAGE_COLORS[repo.language] ?? 'rgb(var(--accent))' }}
                                    aria-hidden="true"
                                  />
                                  {repo.language}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1">
                                <Star className="h-3 w-3" aria-hidden="true" />
                                {repo.stargazers_count}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <GitFork className="h-3 w-3" aria-hidden="true" />
                                {repo.forks_count}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                Updated {timeAgo(repo.pushed_at)}
                              </span>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>

              <div className="space-y-5">
                {/* Languages */}
                <Reveal delay={0.06}>
                  <div className="card-base p-5 sm:p-7">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                      Programming languages
                    </h3>
                    {languages.length === 0 ? (
                      <p className="mt-4 text-sm text-muted">Language data is not available yet.</p>
                    ) : (
                      <>
                        <ul className="mt-5 space-y-3.5">
                          {languages.map((language) => (
                            <li key={language.name}>
                              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                                <span className="inline-flex items-center gap-2 font-medium text-text">
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ background: language.color }}
                                    aria-hidden="true"
                                  />
                                  {language.name}
                                </span>
                                <span className="font-mono text-[10px] text-muted">
                                  {language.share}% of repos
                                </span>
                              </div>
                              <div className="h-1.5 overflow-hidden rounded-full bg-line/10">
                                <div
                                  className="h-full rounded-full"
                                  style={{ width: `${Math.max(language.share, 3)}%`, background: language.color }}
                                />
                              </div>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-[11px] leading-relaxed text-muted">
                          Based on the main language of each public, non-forked repository.
                        </p>
                      </>
                    )}
                  </div>
                </Reveal>

                {/* Recent activity */}
                <Reveal delay={0.12}>
                  <div className="card-base p-5 sm:p-7">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                      Recent public activity
                    </h3>
                    {recentEvents.length === 0 ? (
                      <p className="mt-4 text-sm text-muted">No recent public activity was found.</p>
                    ) : (
                      <ul className="mt-5 space-y-4">
                        {recentEvents.map((event) => (
                          <li key={event.id} className="flex gap-3">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent2" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="break-words text-[13px] leading-snug text-text">
                                {describeEvent(event)}
                              </p>
                              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                                {timeAgo(event.created_at)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-4 text-[11px] leading-relaxed text-muted">
                      Public events reported by the GitHub API. For the full contribution graph, open the profile.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
