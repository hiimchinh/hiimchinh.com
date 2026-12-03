import assert from "node:assert/strict";
import test from "node:test";
import { contributionGrid, recentWindow } from "../src/utils/contribution-grid.ts";

// 2026-01-01 is a Thursday, so the first column starts with four blank Sun–Wed cells.
const days: [string, number][] = [
  ["2026-01-01", 0],
  ["2026-01-02", 1],
  ["2026-01-03", 4],
  ["2026-01-04", 10],
  ["2026-01-05", 40],
  ["2026-01-06", 2],
  ["2026-02-01", 7],
];

test("columns are Sunday-first weeks with blanks before the first day", () => {
  const grid = contributionGrid(days, []);
  assert.equal(grid.weeks[0].length, 7);
  assert.deepEqual(
    grid.weeks[0].map(cell => cell?.date ?? null),
    [null, null, null, null, "2026-01-01", "2026-01-02", "2026-01-03"]
  );
  assert.equal(grid.weeks[1][0]?.date, "2026-01-04");
});

test("days missing from the snapshot between two dates count as zero", () => {
  const grid = contributionGrid(days, []);
  const jan15 = grid.weeks.flat().find(cell => cell?.date === "2026-01-15");
  assert.deepEqual(jan15, { date: "2026-01-15", count: 0, level: 0 });
});

test("levels split the active days into quartiles; zero stays level 0", () => {
  const grid = contributionGrid(days, []);
  const level = (date: string) =>
    grid.weeks.flat().find(cell => cell?.date === date)?.level;
  // Active counts sorted: 1 2 4 7 10 40 → quartile cut-offs 2, 7, 10.
  assert.equal(level("2026-01-01"), 0);
  assert.equal(level("2026-01-02"), 1);
  assert.equal(level("2026-01-06"), 1);
  assert.equal(level("2026-01-03"), 2);
  assert.equal(level("2026-02-01"), 2);
  assert.equal(level("2026-01-04"), 3);
  assert.equal(level("2026-01-05"), 4);
});

test("a month label sits on the first column that holds its first day", () => {
  const grid = contributionGrid(days, []);
  assert.deepEqual(grid.months[0], { week: 0, month: 0 });
  const feb = grid.months.find(m => m.month === 1);
  // 2026-02-01 is a Sunday: it opens column 5.
  assert.deepEqual(feb, { week: 5, month: 1 });
});

test("totals report the sum, the busiest day and the active days", () => {
  const grid = contributionGrid(days, []);
  assert.equal(grid.total, 64);
  assert.deepEqual(grid.busiest, { date: "2026-01-05", count: 40 });
  assert.equal(grid.activeDays, 6);
});

test("posts become pins on their week, grouped when they share one", () => {
  const grid = contributionGrid(days, [
    { date: "2026-01-05", title: "B", href: "/b/" },
    { date: "2026-01-04", title: "A", href: "/a/" },
    { date: "2026-02-01", title: "C", href: "/c/" },
    { date: "2025-12-31", title: "Old", href: "/old/" },
  ]);
  assert.deepEqual(grid.pins, [
    {
      week: 1,
      number: 1,
      posts: [
        { date: "2026-01-04", title: "A", href: "/a/" },
        { date: "2026-01-05", title: "B", href: "/b/" },
      ],
    },
    { week: 5, number: 2, posts: [{ date: "2026-02-01", title: "C", href: "/c/" }] },
  ]);
});

// Every day from 2026-01-01 to 2026-08-15 (a Saturday): 33 columns, 0-32.
const longDays: [string, number][] = [];
for (let ms = Date.parse("2026-01-01T00:00:00Z"); ms <= Date.parse("2026-08-15T00:00:00Z"); ms += 86_400_000) {
  longDays.push([new Date(ms).toISOString().slice(0, 10), 1]);
}
const post = (date: string, title: string) => ({ date, title, href: `/${title}/` });
// Columns (Sunday-first, 2026-01-01 is a Thursday): Jan 12 = 2, Mar 2 = 9,
// Mar 10 = 10, May 20 = 20, Jun 30 = 26, Jul 28 = 30, Aug 12 = 32.
const longPosts = [
  post("2026-01-12", "p1"),
  post("2026-03-02", "p2"),
  post("2026-03-10", "p3"),
  post("2026-05-20", "p4"),
  post("2026-06-30", "p5"),
  post("2026-07-28", "p6"),
  post("2026-08-12", "p7"),
];

test("the recent window starts on the column holding the day N months before the last day", () => {
  const grid = contributionGrid(longDays, longPosts);
  // 2026-08-15 minus 6 months is 2026-02-15, a Sunday that opens column 7.
  const win = recentWindow(grid, 6);
  assert.equal(win.startWeek, 7);
  assert.deepEqual(win.months, [
    { week: 9, month: 2 },
    { week: 13, month: 3 },
    { week: 17, month: 4 },
    { week: 22, month: 5 },
    { week: 26, month: 6 },
    { week: 30, month: 7 },
  ]);
});

test("a series shorter than the window starts at column 0 and keeps every month", () => {
  const grid = contributionGrid(days, []);
  const win = recentWindow(grid, 6);
  assert.equal(win.startWeek, 0);
  assert.deepEqual(win.months, grid.months);
});

test("window pins keep at most 3, newest first, none closer than 3 columns", () => {
  const grid = contributionGrid(longDays, longPosts);
  const win = recentWindow(grid, 6);
  // p7 (col 32) wins, p6 (col 30) is too close to it, p5 (26) and p4 (20)
  // fit, p3 and p2 exceed the cap, p1 is before the window.
  assert.deepEqual(
    win.pins.map(pin => [pin.number, pin.week]),
    [
      [4, 20],
      [5, 26],
      [7, 32],
    ]
  );
});
