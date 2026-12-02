import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

// Runs scripts/vault-publish.sh against a temporary vault. git is a fake on
// PATH (no remote, no GitHub): it fails `worktree add` for a draft whose slug
// starts with "broken", the way a failed fetch or push ends the child run.
// Every other draft has an unwritten callout, so the real vault-draft.mjs
// blocks it and the child run finishes normally.
const repo = join(dirname(fileURLToPath(import.meta.url)), "..");

const FAKE_GIT = `#!/usr/bin/env bash
dir=""
if [ "$1" = "-C" ]; then dir="$2"; shift 2; fi
if [ "$1" = worktree ] && [ "$2" = add ]; then
  branch="$5" wt="$6"
  case "$branch" in vault/broken*) echo "fatal: cannot add worktree" >&2; exit 128 ;; esac
  mkdir -p "$wt" && cp -r "$dir/scripts" "$dir/src" "$wt/"
fi
exit 0
`;

const note = (status: string) =>
  [
    "---",
    `status: ${status}`,
    "locale: en",
    'title: "A draft"',
    "pubDatetime: 2026-11-11T07:00:00+07:00",
    "draft: true",
    "---",
    "",
    "> [!todo] Chính viết: mở bài",
    "",
    "Body.",
    "",
  ].join("\n");

function runPublish(drafts: Record<string, string>) {
  const root = mkdtempSync(join(tmpdir(), "vault-publish-"));
  try {
    const bin = join(root, "bin");
    const vaultDrafts = join(root, "vault", "HC", "blog-drafts");
    mkdirSync(bin);
    mkdirSync(vaultDrafts, { recursive: true });
    writeFileSync(join(bin, "git"), FAKE_GIT);
    chmodSync(join(bin, "git"), 0o755);
    for (const [slug, status] of Object.entries(drafts)) {
      writeFileSync(join(vaultDrafts, `${slug}.md`), note(status));
    }
    const result = spawnSync("bash", [join(repo, "scripts/vault-publish.sh")], {
      encoding: "utf8",
      env: {
        HOME: root,
        PATH: `${bin}:${process.env.PATH}`,
        VAULT: join(root, "vault"),
        REPO: repo,
        // Keeps the lock away from the real timer's lock on home-cook, and
        // the script's mktemp worktrees inside root, which is removed below.
        XDG_RUNTIME_DIR: root,
        TMPDIR: root,
      },
    });
    return result;
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("a run where every done draft finishes exits 0", () => {
  const run = runPublish({ a: "done", b: "draft" });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /chưa đăng a:/);
});

test("a failed draft does not stop the next one, and the run exits 1 at the end", () => {
  const run = runPublish({ "broken-a": "done", "z-later": "done" });
  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.match(run.stdout, /lỗi khi đăng broken-a/);
  assert.match(run.stdout, /chưa đăng z-later:/);
  assert.match(
    run.stderr,
    /^vault-publish: 1 of 2 done drafts failed \(threshold 1\)$/m
  );
});

test("a run with no done drafts exits 0", () => {
  const run = runPublish({ a: "draft" });
  assert.equal(run.status, 0, run.stderr);
});
