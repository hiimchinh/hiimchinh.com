import snapshot from "./contributions-2026.json";

/**
 * GitHub activity on the home page. Counts come from the committed snapshot
 * (`node scripts/fetch-contributions.mjs`).
 */
export const contributions = snapshot as {
  login: string;
  year: number;
  asOf: string;
  totalContributions: number;
  commitContributions: number;
  mergedPrs: number;
  publicMergedPrs: number;
  days: [string, number][];
};

/** The merged pull requests in public repositories, as anyone can open them. */
export const mergedPrsUrl = `https://github.com/search?${new URLSearchParams({
  q: `author:${contributions.login} is:pr is:merged created:${contributions.year}-01-01..${contributions.year}-12-31`,
  type: "pullrequests",
})}`;
