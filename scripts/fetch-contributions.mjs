#!/usr/bin/env node
// Snapshot the home page receipts: the GitHub contribution calendar for the
// year and the counts shown next to it. Run by hand; the build reads only the
// committed JSON, so a build never calls GitHub.
//
//   node scripts/fetch-contributions.mjs [--year 2026] [--login hiimchinh]
//
// Needs an authenticated `gh` CLI.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const year = Number(opt("year", new Date().getFullYear()));
const login = opt("login", "hiimchinh");
const out = new URL(`../src/data/contributions-${year}.json`, import.meta.url);

const gh = ghArgs => execFileSync("gh", ghArgs, { encoding: "utf8" }).trim();

const query = `query($login: String!, $from: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from) {
      totalCommitContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const collection = JSON.parse(
  gh([
    "api",
    "graphql",
    "-f",
    `query=${query}`,
    "-f",
    `login=${login}`,
    "-f",
    `from=${year}-01-01T00:00:00Z`,
    "--jq",
    ".data.user.contributionsCollection",
  ])
);

const mergedPrs = Number(
  gh([
    "api",
    "-X",
    "GET",
    "search/issues",
    "-f",
    `q=author:${login} is:pr is:merged created:>=${year}-01-01`,
    "--jq",
    ".total_count",
  ])
);

// The same search without a login sees public repos only: anyone can re-run it.
const publicSearch = `https://api.github.com/search/issues?q=author:${login}+is:pr+is:merged+created:%3E%3D${year}-01-01`;
const publicResponse = await fetch(publicSearch, {
  headers: { Accept: "application/vnd.github+json" },
});
if (!publicResponse.ok) {
  throw new Error(`public PR search failed: HTTP ${publicResponse.status}`);
}
const publicMergedPrs = Number((await publicResponse.json()).total_count);

// The calendar runs a full year from `from`; drop the days that have not happened.
const today = new Date().toISOString().slice(0, 10);
const days = collection.contributionCalendar.weeks
  .flatMap(week => week.contributionDays)
  .filter(day => day.date.startsWith(`${year}-`) && day.date <= today)
  .map(day => [day.date, day.contributionCount]);

const snapshot = {
  login,
  year,
  asOf: new Date().toISOString(),
  totalContributions: collection.contributionCalendar.totalContributions,
  commitContributions: collection.totalCommitContributions,
  mergedPrs,
  publicMergedPrs,
  days,
};

writeFileSync(out, `${JSON.stringify(snapshot)}\n`);
process.stdout.write(
  `${out.pathname}: ${snapshot.totalContributions} contributions, ` +
    `${snapshot.commitContributions} commits, ${mergedPrs} merged PRs (${publicMergedPrs} public), ` +
    `${days.length} days, as of ${snapshot.asOf}\n`
);
