import snapshot from "./contributions-2026.json";
import type { HomeCopy } from "./home";

/**
 * Numbers on the home page and how a reader re-checks each one. Counts come
 * from the committed snapshot (`node scripts/fetch-contributions.mjs`), so
 * the page shows the time they were taken.
 */
export type Receipt = {
  value: number;
  label: string;
  command?: string;
  /** Says who can run `command`, shown above it. */
  commandNote?: string;
  /** The same count as anyone sees it without a login. */
  publicCheck?: { label: string; value: number; link: string; url: string };
  source?: { label: string; url: string };
};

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

const calendarQuery = (field: string) =>
  `gh api graphql -f query='{user(login:"${contributions.login}"){contributionsCollection(from:"${contributions.year}-01-01T00:00:00Z"){${field}}}}' --jq '.data.user.contributionsCollection'`;

export function receipts(copy: HomeCopy): Receipt[] {
  return [
    {
      value: contributions.commitContributions,
      label: copy.receipts.commits,
      command: calendarQuery("totalCommitContributions"),
    },
    {
      value: contributions.mergedPrs,
      label: copy.receipts.mergedPrs,
      command: `gh api -X GET search/issues -f q='author:${contributions.login} is:pr is:merged created:>=${contributions.year}-01-01' --jq .total_count`,
      commandNote: copy.receipts.ownerOnly,
      publicCheck: {
        label: copy.receipts.publicOnly,
        value: contributions.publicMergedPrs,
        link: copy.receipts.publicLink,
        url: `https://api.github.com/search/issues?q=author:${contributions.login}+is:pr+is:merged+created:%3E%3D${contributions.year}-01-01`,
      },
    },
    {
      value: 7,
      label: copy.receipts.years,
      source: {
        label: copy.receipts.yearsSource,
        url: "https://www.linkedin.com/in/hiimchinh/",
      },
    },
  ];
}
