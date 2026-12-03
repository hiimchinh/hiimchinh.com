/**
 * Turns a year of daily contribution counts into the home page heatmap:
 * Sunday-first week columns, a 0–4 shade per day, month labels and pins for
 * the posts published that year. Pure, so the page renders it at build time.
 */

export type Cell = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type PinPost = { date: string; title: string; href: string };
export type Pin = { week: number; number: number; posts: PinPost[] };

export type ContributionGrid = {
  weeks: (Cell | null)[][];
  months: { week: number; month: number }[];
  pins: Pin[];
  total: number;
  busiest: { date: string; count: number };
  activeDays: number;
};

const DAY_MS = 86_400_000;
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function contributionGrid(
  days: [string, number][],
  posts: PinPost[]
): ContributionGrid {
  const counts = new Map(days);
  const sortedDates = days.map(([date]) => date).sort();
  const first = utc(sortedDates[0]);
  const last = utc(sortedDates[sortedDates.length - 1]);
  const offset = new Date(first).getUTCDay();
  const weekOf = (ms: number) => Math.floor((ms - first) / DAY_MS + offset) / 7;
  const columnOf = (ms: number) => Math.floor(weekOf(ms));

  // Quartiles of the active days: an outlier day must not wash out the rest.
  const active = days.map(([, count]) => count).filter(count => count > 0);
  active.sort((a, b) => a - b);
  const cut = (k: number) => active[Math.floor((active.length * k) / 4)] ?? 0;
  const [q1, q2, q3] = [cut(1), cut(2), cut(3)];
  const levelOf = (count: number): Cell["level"] =>
    count === 0 ? 0 : count <= q1 ? 1 : count <= q2 ? 2 : count <= q3 ? 3 : 4;

  const weeks: (Cell | null)[][] = [];
  const months: ContributionGrid["months"] = [];
  let busiest = { date: sortedDates[0], count: -1 };
  for (let ms = first; ms <= last; ms += DAY_MS) {
    const date = isoDay(ms);
    const count = counts.get(date) ?? 0;
    const column = columnOf(ms);
    weeks[column] ??= Array<Cell | null>(7).fill(null);
    weeks[column][new Date(ms).getUTCDay()] = {
      date,
      count,
      level: levelOf(count),
    };
    if (date.endsWith("-01") || ms === first) {
      months.push({ week: column, month: new Date(ms).getUTCMonth() });
    }
    if (count > busiest.count) busiest = { date, count };
  }

  const inRange = posts
    .filter(post => utc(post.date) >= first && utc(post.date) <= last)
    .sort((a, b) => a.date.localeCompare(b.date));
  const pins: Pin[] = [];
  for (const post of inRange) {
    const week = columnOf(utc(post.date));
    const pin = pins.find(p => p.week === week);
    if (pin) pin.posts.push(post);
    else pins.push({ week, number: pins.length + 1, posts: [post] });
  }

  return {
    weeks,
    months,
    pins,
    total: active.reduce((sum, count) => sum + count, 0),
    busiest,
    activeDays: active.length,
  };
}
