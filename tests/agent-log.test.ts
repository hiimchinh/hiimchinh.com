import assert from "node:assert/strict";
import test from "node:test";
import { publicAgentLog } from "../src/utils/agent-log.ts";

const NOW = new Date("2026-12-30T17:00:00Z");
const NONE = { reviews: [], permission: [], unfinished: [], wording: [], jobs: [] };

test("a review of a private repository keeps only the time and the outcome", () => {
  const log = publicAgentLog(
    {
      ...NONE,
      reviews: [
        {
          verdict: "FAIL",
          repo: "acme/secret-erp",
          pr: 12,
          reason: "customer Acme loses money",
          session_id: "s",
          at: "2026-12-30T16:03:41+00:00",
        },
      ],
    },
    NOW
  );
  assert.deepEqual(log.events, [{ at: "2026-12-30T16:03:00.000Z", kind: "review-fail" }]);
  assert.doesNotMatch(JSON.stringify(log), /acme|secret|money|"pr"/i);
});

test("a review of the public Colliedesk repository links its pull request", () => {
  const log = publicAgentLog(
    {
      ...NONE,
      reviews: [
        { verdict: "PASS", repo: "colliedesk/colliedesk", pr: 1031, at: "2026-12-30T16:03:41+00:00" },
      ],
    },
    NOW
  );
  assert.deepEqual(log.events, [
    { at: "2026-12-30T16:03:00.000Z", kind: "review-pass", pr: 1031 },
  ]);
});

test("a guard shows only what it blocked, never the sentence", () => {
  const at = "2026-12-30T15:00:00+00:00";
  const log = publicAgentLog(
    {
      ...NONE,
      permission: [
        { at, decision: "block", ask: "Merge PR for Acme?" },
        { at, decision: "gate", ask: "x" },
      ],
      unfinished: [
        { at, decision: "block", sentence: "Acme is not done" },
        { at, decision: "second", sentence: "" },
      ],
      wording: [{ at, decision: "block" }, { at, decision: "pass" }],
    },
    NOW
  );
  assert.deepEqual(log.events.map(e => e.kind).sort(), [
    "guard-permission",
    "guard-unfinished",
    "guard-wording",
  ]);
  assert.doesNotMatch(JSON.stringify(log), /Acme/);
});

test("a recovered job keeps its downtime but not its name", () => {
  const ts = Date.parse("2026-12-30T14:00:00Z") / 1000;
  const log = publicAgentLog(
    {
      ...NONE,
      jobs: [
        { ts, event: "recovered", unit: "acme-sync.service", minutes: 65 },
        { ts, event: "first_seen", unit: "acme-sync.service" },
      ],
    },
    NOW
  );
  assert.deepEqual(
    log.events.find(e => e.kind === "job-recovered"),
    { at: "2026-12-30T14:00:00.000Z", kind: "job-recovered", minutes: 65 }
  );
  assert.doesNotMatch(JSON.stringify(log), /acme/);
});

test("counts cover the last 24 hours; the list holds the newest 8, newest first", () => {
  const review = (hour: number) => ({
    verdict: "PASS",
    repo: "x/y",
    pr: 1,
    at: `2026-12-30T${String(hour).padStart(2, "0")}:00:00Z`,
  });
  const log = publicAgentLog(
    {
      ...NONE,
      reviews: [
        { ...review(0), at: "2026-12-29T16:59:00Z" },
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(review),
        { ...review(0), at: "2026-12-30T18:00:00Z" },
        { ...review(11), verdict: "STALE" },
      ],
    },
    NOW
  );
  assert.equal(log.counts["review-pass"], 10);
  assert.equal(log.events.length, 8);
  assert.equal(log.events[0].at, "2026-12-30T10:00:00.000Z");
  assert.equal(log.asOf, "2026-12-30T17:00:00.000Z");
});
