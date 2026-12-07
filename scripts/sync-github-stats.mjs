import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SRC_STATS_PATH = path.join(ROOT_DIR, 'src', 'data', 'githubStats.json');
const PUBLIC_STATS_PATH = path.join(ROOT_DIR, 'public', 'github-stats.json');

const USERNAME = process.env.GITHUB_USERNAME || 'jpsc17';
const START_YEAR = 2024;
const MONTH_LABELS_PT = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
];

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function writeStatsFiles(data) {
  const json = `${JSON.stringify(data, null, 2)}\n`;
  fs.mkdirSync(path.dirname(SRC_STATS_PATH), { recursive: true });
  fs.mkdirSync(path.dirname(PUBLIC_STATS_PATH), { recursive: true });
  fs.writeFileSync(SRC_STATS_PATH, json, 'utf8');
  fs.writeFileSync(PUBLIC_STATS_PATH, json, 'utf8');
}

function readExistingStats() {
  if (!fs.existsSync(SRC_STATS_PATH)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(SRC_STATS_PATH, 'utf8'));
}

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'jpsc17-portfolio-sync',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} on ${url}: ${text.slice(0, 200)}`);
  }

  return res.json();
}

async function graphql(query, variables, token) {
  const body = await fetchJson('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (body.errors && body.errors.length > 0) {
    throw new Error(`GraphQL errors: ${JSON.stringify(body.errors)}`);
  }

  return body.data;
}

async function syncPublicFallback(existing, fallbackToken) {
  const headers = fallbackToken ? { Authorization: `Bearer ${fallbackToken}` } : {};
  let nextStats = existing;

  try {
    const user = await fetchJson(
      `https://api.github.com/users/${encodeURIComponent(USERNAME)}`,
      { headers },
    );

    if (typeof user.public_repos === 'number') {
      const privateRepos = existing?.summary?.privateRepos ?? 0;
      nextStats = {
        ...existing,
        summary: {
          ...existing.summary,
          publicRepos: user.public_repos,
          totalRepos: user.public_repos + privateRepos,
        },
      };
    }
  } catch (err) {
    console.warn(`[sync-github-stats] Fallback REST warning: ${err.message}`);
  }

  writeStatsFiles(nextStats);
  console.log(
    `[sync-github-stats] GH_STATS_TOKEN not set; preserved private snapshot (${nextStats.summary.totalCommits} commits, ${nextStats.summary.totalRepos} repos).`,
  );
}

async function syncFullStats(token) {
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const generatedAt = now.toISOString().slice(0, 10);
  const generatedAtIso = now.toISOString();

  // 1. Yearly contributions & commit counts (2024 .. currentYear)
  const YEAR_QUERY = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
          }
        }
      }
    }
  `;

  const yearly = [];
  for (let year = START_YEAR; year <= currentYear; year += 1) {
    const from = `${year}-01-01T00:00:00Z`;
    const to = year === currentYear ? generatedAtIso : `${year}-12-31T23:59:59Z`;
    const data = await graphql(YEAR_QUERY, { login: USERNAME, from, to }, token);
    const col = data?.user?.contributionsCollection;
    if (!col) continue;

    yearly.push({
      year,
      commits:
        (col.totalCommitContributions ?? 0) + (col.restrictedContributionsCount ?? 0),
      contributions: col.contributionCalendar?.totalContributions ?? 0,
    });
  }

  const totalCommits = yearly.reduce((sum, y) => sum + y.commits, 0);
  const totalContributions = yearly.reduce((sum, y) => sum + y.contributions, 0);

  // 2. Rolling 12-month calendar + streak + peak day + monthly bars
  const oneYearAgo = new Date(now);
  oneYearAgo.setUTCFullYear(oneYearAgo.getUTCFullYear() - 1);
  const ROLLING_QUERY = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const rollingData = await graphql(
    ROLLING_QUERY,
    { login: USERNAME, from: oneYearAgo.toISOString(), to: generatedAtIso },
    token,
  );
  const rollingCol = rollingData.user.contributionsCollection;
  const yearCommits =
    (rollingCol.totalCommitContributions ?? 0) +
    (rollingCol.restrictedContributionsCount ?? 0);
  const yearContributions = rollingCol.contributionCalendar?.totalContributions ?? 0;

  const calendarWeeks = (rollingCol.contributionCalendar?.weeks ?? []).map((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level: LEVEL_MAP[d.contributionLevel] ?? 0,
    })),
  );

  const flatDays = calendarWeeks
    .flat()
    .sort((a, b) => a.date.localeCompare(b.date));

  let activeDays12m = 0;
  let bestStreak = 0;
  let runningStreak = 0;
  let peakDay = { date: generatedAt, count: 0 };
  const monthBuckets = new Map();

  for (const day of flatDays) {
    if (day.count > 0) {
      activeDays12m += 1;
      runningStreak += 1;
      if (runningStreak > bestStreak) {
        bestStreak = runningStreak;
      }
      if (day.count > peakDay.count) {
        peakDay = { date: day.date, count: day.count };
      }
    } else {
      runningStreak = 0;
    }

    const ym = day.date.slice(0, 7);
    monthBuckets.set(ym, (monthBuckets.get(ym) ?? 0) + day.count);
  }

  // Build exact 12-month sequence ending at current UTC month
  const monthly = [];
  for (let offset = 11; offset >= 0; offset -= 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    const yearStr = String(d.getUTCFullYear());
    const monthIdx = d.getUTCMonth();
    const monthStr = String(monthIdx + 1).padStart(2, '0');
    const ym = `${yearStr}-${monthStr}`;
    monthly.push({
      ym,
      label: MONTH_LABELS_PT[monthIdx],
      year: yearStr,
      count: monthBuckets.get(ym) ?? 0,
    });
  }

  // 3. Owned repositories (public + private) & language bytes (non-fork only)
  const REPOS_QUERY = `
    query($after: String) {
      viewer {
        login
        repositories(first: 100, after: $after, ownerAffiliations: OWNER) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            isPrivate
            isFork
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node {
                  name
                  color
                }
              }
            }
          }
        }
      }
    }
  `;

  let publicRepos = 0;
  let privateRepos = 0;
  const langTotals = new Map();
  let after = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const repoData = await graphql(REPOS_QUERY, { after }, token);
    const repoPage = repoData?.viewer?.repositories;
    const nodes = repoPage?.nodes ?? [];

    for (const repo of nodes) {
      if (repo.isPrivate) {
        privateRepos += 1;
      } else {
        publicRepos += 1;
      }

      if (repo.isFork) {
        continue;
      }

      for (const edge of repo.languages?.edges ?? []) {
        const name = edge.node?.name;
        const color = edge.node?.color || '#64748b';
        const size = edge.size ?? 0;
        if (!name || size <= 0) continue;

        const prev = langTotals.get(name) ?? { name, bytes: 0, repos: 0, color };
        prev.bytes += size;
        prev.repos += 1;
        langTotals.set(name, prev);
      }
    }

    hasNextPage = Boolean(repoPage?.pageInfo?.hasNextPage);
    after = repoPage?.pageInfo?.endCursor ?? null;
  }

  const totalRepos = publicRepos + privateRepos;
  const sortedLangs = Array.from(langTotals.values()).sort((a, b) => b.bytes - a.bytes);
  const totalLangBytes = sortedLangs.reduce((sum, l) => sum + l.bytes, 0) || 1;

  const topSix = sortedLangs.slice(0, 6);
  const remainder = sortedLangs.slice(6);

  const languages = topSix.map((l) => ({
    name: l.name,
    bytes: l.bytes,
    percentage: Number(((l.bytes / totalLangBytes) * 100).toFixed(1)),
    repos: l.repos,
    color: l.color,
  }));

  if (remainder.length > 0) {
    const otherBytes = remainder.reduce((sum, l) => sum + l.bytes, 0);
    const otherRepos = remainder.reduce((sum, l) => sum + l.repos, 0);
    languages.push({
      name: 'Outras',
      bytes: otherBytes,
      percentage: Number(((otherBytes / totalLangBytes) * 100).toFixed(1)),
      repos: otherRepos,
      color: '#64748b',
    });
  }

  const output = {
    username: USERNAME,
    generatedAt,
    generatedAtIso,
    summary: {
      totalCommits,
      totalContributions,
      yearCommits,
      yearContributions,
      totalRepos,
      publicRepos,
      privateRepos,
      activeDays12m,
      bestStreak,
      peakDay,
    },
    yearly,
    monthly,
    languages,
    calendarWeeks,
  };

  writeStatsFiles(output);
  console.log(
    `[sync-github-stats] Synced @${USERNAME}: totalCommits=${totalCommits}, totalRepos=${totalRepos} (${publicRepos} public / ${privateRepos} private), yearContributions=${yearContributions}.`,
  );
}

async function main() {
  const existing = readExistingStats();
  const fullToken = process.env.GH_STATS_TOKEN?.trim();
  const fallbackToken = process.env.GITHUB_TOKEN?.trim();

  if (!fullToken) {
    if (!existing) {
      throw new Error('GH_STATS_TOKEN is required when src/data/githubStats.json does not exist.');
    }
    await syncPublicFallback(existing, fallbackToken);
    return;
  }

  try {
    await syncFullStats(fullToken);
  } catch (err) {
    if (existing) {
      console.warn(`[sync-github-stats] API error, keeping existing snapshot: ${err.message}`);
      writeStatsFiles(existing);
      return;
    }
    throw err;
  }
}

main().catch((err) => {
  console.error(`[sync-github-stats] Fatal error: ${err.message}`);
  process.exit(1);
});
