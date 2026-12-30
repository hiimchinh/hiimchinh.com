#!/usr/bin/env node
// Snapshot the agent log on the home page from the logs of the agents on this
// machine. src/utils/agent-log.ts decides which fields may be published.
//
//   node scripts/agent-log.mjs            (Node 24, reads ~/.local/state)
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { publicAgentLog } from "../src/utils/agent-log.ts";

const state = process.env.AGENT_STATE_DIR ?? join(homedir(), ".local/state");
const rows = path =>
  readFileSync(join(state, path), "utf8")
    .split("\n")
    .filter(Boolean)
    .map(line => JSON.parse(line));

const log = publicAgentLog(
  {
    reviews: rows("hclabs/agent-review/verdicts.jsonl"),
    permission: rows("hclabs/ask-permission-guard.jsonl"),
    unfinished: rows("hclabs/unfinished-work-guard.jsonl"),
    wording: rows("hclabs/plain-reply-guard.jsonl"),
    jobs: rows("unit-self-heal/events.jsonl"),
  },
  new Date()
);
const out = new URL("../src/data/agent-log.json", import.meta.url);
writeFileSync(out, `${JSON.stringify(log, null, 2)}\n`);
process.stdout.write(`${JSON.stringify(log.counts)}\n`);
