import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import rawStats from '../data/githubStats.json';
import { resolvePublicAsset } from '../utils/assetUrl';

export interface CalendarDay {
  date: string;
  count: number;
  level: number;
}

export interface GithubStatsData {
  username: string;
  generatedAt: string;
  generatedAtIso?: string;
  summary: {
    totalCommits: number;
    totalContributions: number;
    yearCommits: number;
    yearContributions: number;
    totalRepos: number;
    publicRepos: number;
    privateRepos: number;
    activeDays12m: number;
    bestStreak: number;
    peakDay: {
      date: string;
      count: number;
    };
  };
  yearly: Array<{
    year: number;
    commits: number;
    contributions: number;
  }>;
  monthly: Array<{
    ym: string;
    label: string;
    year: string;
    count: number;
  }>;
  languages: Array<{
    name: string;
    bytes: number;
    percentage: number;
    repos: number;
    color: string;
  }>;
  calendarWeeks: CalendarDay[][];
}

interface GithubPublicEvent {
  type?: string;
  created_at?: string;
  payload?: {
    size?: number;
    commits?: unknown[];
  };
}

interface GithubStatsContextValue {
  stats: GithubStatsData;
  isLive: boolean;
  liveDeltaCommits: number;
}

const initialStats = rawStats as GithubStatsData;

const GithubStatsContext = createContext<GithubStatsContextValue>({
  stats: initialStats,
  isLive: false,
  liveDeltaCommits: 0,
});

function computeLevel(count: number, maxCount: number): number {
  if (count <= 0) return 0;
  const ratio = count / Math.max(maxCount, 1);
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function isSnapshotNewerOrEqual(candidate: GithubStatsData, fallback: GithubStatsData): boolean {
  const cIso = candidate.generatedAtIso ?? `${candidate.generatedAt}T00:00:00Z`;
  const fIso = fallback.generatedAtIso ?? `${fallback.generatedAt}T00:00:00Z`;
  return cIso >= fIso;
}

export function GithubStatsProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<GithubStatsContextValue>({
    stats: initialStats,
    isLive: false,
    liveDeltaCommits: 0,
  });

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function hydrateLiveStats() {
      let baseStats = initialStats;

      // 1. Load latest static/scheduled JSON emitted alongside the site
      try {
        const snapshotRes = await fetch(resolvePublicAsset('/github-stats.json'), {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (snapshotRes.ok) {
          const parsed = (await snapshotRes.json()) as GithubStatsData;
          if (parsed?.summary && typeof parsed.summary.totalCommits === 'number') {
            if (isSnapshotNewerOrEqual(parsed, initialStats)) {
              baseStats = parsed;
            }
          }
        }
      } catch {
        // Silent fallback to bundled snapshot
      }

      if (cancelled) return;

      const cutoffIso = baseStats.generatedAtIso ?? `${baseStats.generatedAt}T23:59:59Z`;

      // 2. Fetch real-time public profile + recent public push events
      const [userResult, eventsResult] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${encodeURIComponent(baseStats.username)}`, {
          signal: controller.signal,
        }).then((res) => (res.ok ? res.json() : null)),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(baseStats.username)}/events/public?per_page=100`,
          { signal: controller.signal },
        ).then((res) => (res.ok ? res.json() : null)),
      ]);

      if (cancelled) return;

      let nextPublicRepos = baseStats.summary.publicRepos;
      let anyLiveSuccess = false;

      if (
        userResult.status === 'fulfilled' &&
        userResult.value &&
        typeof userResult.value.public_repos === 'number'
      ) {
        nextPublicRepos = userResult.value.public_repos;
        anyLiveSuccess = true;
      }

      let deltaCommits = 0;
      const deltaByYear = new Map<number, number>();
      const deltaByMonth = new Map<string, number>();
      const deltaByDay = new Map<string, number>();

      if (eventsResult.status === 'fulfilled' && Array.isArray(eventsResult.value)) {
        anyLiveSuccess = true;
        for (const ev of eventsResult.value as GithubPublicEvent[]) {
          if (ev.type !== 'PushEvent' || !ev.created_at) continue;
          if (ev.created_at <= cutoffIso) continue;

          const commitsInPush =
            typeof ev.payload?.size === 'number' && ev.payload.size > 0
              ? ev.payload.size
              : Array.isArray(ev.payload?.commits) && ev.payload.commits.length > 0
                ? ev.payload.commits.length
                : 1;

          deltaCommits += commitsInPush;

          const dayKey = ev.created_at.slice(0, 10);
          const monthKey = ev.created_at.slice(0, 7);
          const yearKey = Number(ev.created_at.slice(0, 4));

          deltaByDay.set(dayKey, (deltaByDay.get(dayKey) ?? 0) + commitsInPush);
          deltaByMonth.set(monthKey, (deltaByMonth.get(monthKey) ?? 0) + commitsInPush);
          if (!Number.isNaN(yearKey)) {
            deltaByYear.set(yearKey, (deltaByYear.get(yearKey) ?? 0) + commitsInPush);
          }
        }
      }

      const nextYearly = baseStats.yearly.map((y) => {
        const add = deltaByYear.get(y.year) ?? 0;
        if (add === 0) return y;
        return {
          ...y,
          commits: y.commits + add,
          contributions: y.contributions + add,
        };
      });

      for (const [year, add] of deltaByYear.entries()) {
        if (!nextYearly.some((y) => y.year === year)) {
          nextYearly.push({ year, commits: add, contributions: add });
        }
      }
      nextYearly.sort((a, b) => a.year - b.year);

      const nextMonthly = baseStats.monthly.map((m) => {
        const add = deltaByMonth.get(m.ym) ?? 0;
        if (add === 0) return m;
        return { ...m, count: m.count + add };
      });

      let nextPeakDay = baseStats.summary.peakDay;
      const nextCalendarWeeks = baseStats.calendarWeeks.map((week) =>
        week.map((day) => {
          const add = deltaByDay.get(day.date) ?? 0;
          if (add === 0) return day;
          const nextCount = day.count + add;
          if (nextCount > nextPeakDay.count) {
            nextPeakDay = { date: day.date, count: nextCount };
          }
          return {
            ...day,
            count: nextCount,
            level: computeLevel(nextCount, Math.max(nextPeakDay.count, 10)),
          };
        }),
      );

      let extraActiveDays = 0;
      for (const week of baseStats.calendarWeeks) {
        for (const day of week) {
          if (day.count === 0 && (deltaByDay.get(day.date) ?? 0) > 0) {
            extraActiveDays += 1;
          }
        }
      }

      const nextStats: GithubStatsData = {
        ...baseStats,
        summary: {
          ...baseStats.summary,
          publicRepos: nextPublicRepos,
          totalRepos: nextPublicRepos + baseStats.summary.privateRepos,
          totalCommits: baseStats.summary.totalCommits + deltaCommits,
          yearCommits: baseStats.summary.yearCommits + deltaCommits,
          totalContributions: baseStats.summary.totalContributions + deltaCommits,
          yearContributions: baseStats.summary.yearContributions + deltaCommits,
          activeDays12m: baseStats.summary.activeDays12m + extraActiveDays,
          peakDay: nextPeakDay,
        },
        yearly: nextYearly,
        monthly: nextMonthly,
        calendarWeeks: nextCalendarWeeks,
      };

      setValue({
        stats: nextStats,
        isLive: anyLiveSuccess,
        liveDeltaCommits: deltaCommits,
      });
    }

    hydrateLiveStats();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return (
    <GithubStatsContext.Provider value={value}>
      {children}
    </GithubStatsContext.Provider>
  );
}

export function useGithubStats(): GithubStatsContextValue {
  return useContext(GithubStatsContext);
}
