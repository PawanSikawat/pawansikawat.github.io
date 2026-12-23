const accountYear = 2018;
const dayMilliseconds = 86_400_000;

async function loadCalendar(handle: string, year: number) {
  const url = new URL(`https://github.com/users/${encodeURIComponent(handle)}/contributions`);
  url.search = new URLSearchParams({ from: `${year}-01-01`, to: `${year}-12-31` }).toString();
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`GitHub calendar request failed (${response.status})`);
  const html = await response.text();
  const heading = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\s+in\s+(\d{4})\s*</);
  const total = Number(heading?.[1].replaceAll(",", ""));
  const firstDay = Date.UTC(year, 0, 1);
  const nextYear = Date.UTC(year + 1, 0, 1);
  const levels = new Map<number, number>();
  for (const cell of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\bdata-level="([0-4])"[^>]*>/g)) {
    const day = Date.parse(cell[1]);
    if (day >= firstDay && day < nextYear) levels.set(day, Number(cell[2]));
  }
  if (Number(heading?.[2]) !== year || !Number.isSafeInteger(total) || levels.size !== (nextYear - firstDay) / dayMilliseconds) {
    throw new Error(`GitHub returned an incomplete ${year} contribution calendar`);
  }
  const activeDays = [...levels].filter(([, level]) => level > 0).map(([day]) => day);
  return { total, activeDays };
}

type Streak = { start: number; end: number; length: number };

export function contributionStreaks(activeDays: number[], today: number) {
  let current: Streak | undefined;
  let longest: Streak | undefined;
  for (const day of activeDays.filter(day => day <= today).sort((a, b) => a - b)) {
    current = current && day === current.end + dayMilliseconds
      ? { ...current, end: day, length: current.length + 1 }
      : { start: day, end: day, length: 1 };
    if (!longest || current.length > longest.length) longest = current;
  }
  return {
    current: current && current.end >= today - dayMilliseconds ? current : undefined,
    longest,
  };
}

export async function loadGitHubActivity(handle: string, now = new Date()) {
  const year = now.getUTCFullYear();
  const today = Date.UTC(year, now.getUTCMonth(), now.getUTCDate());
  const years = Array.from({ length: year - accountYear + 1 }, (_, offset) => accountYear + offset);
  const results = await Promise.allSettled(years.map(calendarYear => loadCalendar(handle, calendarYear)));
  const thisYear = results.at(-1);
  const total = thisYear?.status === "fulfilled" ? thisYear.value.total : undefined;
  const calendars = results.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
  if (calendars.length !== years.length) console.warn(`GitHub activity: loaded ${calendars.length} of ${years.length} contribution calendars.`);
  const streaks = calendars.length === years.length ? contributionStreaks(calendars.flatMap(calendar => calendar.activeDays), today) : undefined;
  return { year, today, total, streaks };
}
