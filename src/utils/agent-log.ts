/**
 * Turns the private logs of the agents into the few fields the home page may
 * show. This is an allowlist: a field that is not copied here by name never
 * leaves the machine, so a repository, customer, job or sentence cannot leak
 * through a new log column.
 */
export const EVENT_KINDS = [
  "review-pass",
  "review-fail",
  "guard-permission",
  "guard-unfinished",
  "guard-wording",
  "job-failed",
  "job-recovered",
] as const;
export type EventKind = (typeof EVENT_KINDS)[number];

export type AgentEvent = {
  /** ISO time, cut to the minute. */
  at: string;
  kind: EventKind;
  /** Pull request number, only for the public repository. */
  pr?: number;
  /** How long the job was down. */
  minutes?: number;
};

export type AgentLog = {
  asOf: string;
  counts: Partial<Record<EventKind, number>>;
  events: AgentEvent[];
};

/** A log row also holds private columns; only the ones named here are read. */
type Row<T> = T & Record<string, unknown>;
type Guard = Row<{ at: string; decision: string }>;
export type AgentLogSources = {
  reviews: Row<{ at: string; verdict: string; repo: string; pr: number }>[];
  permission: Guard[];
  unfinished: Guard[];
  wording: Guard[];
  jobs: Row<{ ts: number; event: string; minutes?: number }>[];
};

export const PUBLIC_REPO = "colliedesk/colliedesk";
const SHOWN = 8;
const DAY_MS = 24 * 60 * 60 * 1000;

const toMinute = (when: string | number) => {
  const date = new Date(when);
  date.setUTCSeconds(0, 0);
  return date.toISOString();
};

const blocked = (rows: Guard[], kind: EventKind): AgentEvent[] =>
  rows
    .filter(row => row.decision === "block")
    .map(row => ({ at: toMinute(row.at), kind }));

export function publicAgentLog(sources: AgentLogSources, now: Date): AgentLog {
  const reviews = sources.reviews
    .filter(row => row.verdict === "PASS" || row.verdict === "FAIL")
    .map((row): AgentEvent => ({
      at: toMinute(row.at),
      kind: row.verdict === "PASS" ? "review-pass" : "review-fail",
      ...(row.repo === PUBLIC_REPO && { pr: Number(row.pr) }),
    }));
  const jobs = sources.jobs
    .filter(row => row.event === "recovered" || row.event === "first_seen")
    .map((row): AgentEvent =>
      row.event === "recovered"
        ? {
            at: toMinute(row.ts * 1000),
            kind: "job-recovered",
            minutes: Number(row.minutes),
          }
        : { at: toMinute(row.ts * 1000), kind: "job-failed" }
    );

  const events = [
    ...reviews,
    ...blocked(sources.permission, "guard-permission"),
    ...blocked(sources.unfinished, "guard-unfinished"),
    ...blocked(sources.wording, "guard-wording"),
    ...jobs,
  ]
    .filter(({ at }) => {
      const age = now.getTime() - Date.parse(at);
      return age >= 0 && age <= DAY_MS;
    })
    .sort((a, b) => b.at.localeCompare(a.at));

  const counts: AgentLog["counts"] = {};
  for (const { kind } of events) counts[kind] = (counts[kind] ?? 0) + 1;

  return { asOf: now.toISOString(), counts, events: events.slice(0, SHOWN) };
}
