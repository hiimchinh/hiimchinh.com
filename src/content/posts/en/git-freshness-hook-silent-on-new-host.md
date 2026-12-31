---
title: "My agents' git freshness hook did nothing for at least 55 days after I moved them to Linux"
description: "A hook that fetches before my coding agents read git state returned 0 on every call for at least 55 days, because it looked for ~/Work on a Linux server that keeps repos in ~/work. What it hid, and how the hook now reports that it did nothing."
pubDatetime: 2026-11-09T15:30:00+07:00
readerCheck:
  date: 2026-12-31
  full: 4
  total: 4
tags: ["ai-agents", "claude-code", "git", "hooks"]
stance: "Agents make the mistakes now, so rules belong in the harness as hooks, defaults and checks, not in advice."
audience: "Engineers who run coding agents on a server and rely on hooks to keep the agents' git view current"
seoTitle: "My agents' git hook did nothing for at least 55 days"
seoDescription: "A hook that fetches before my agents read git state looked for ~/Work on a server that keeps repos in ~/work, so it did nothing for at least 55 days."
readerQuestions:
  - "Why did my coding agent say a branch was not merged when it was?"
  - "What should my agent compare a branch against, so it does not read a stale main?"
  - "How can a Claude Code hook fail without anyone noticing?"
  - "How do I check whether my own fetch hook still works?"
factCheck:
  date: 2026-12-31
  claims: 26
  verified: 23
  owner: 3
---

My git freshness hook, which fetches before my coding agents read git state, returned 0 on every call for at least 55 days and refreshed nothing. On 9 November 2026, 29 of the 47 local default branches on my build server were behind `origin`.

## Why the hook exists

On 20 August 2026 an agent told me a branch was pushed but had no pull request. It had merged through two PRs, on 17 and 19 August. The local `main` was 75 commits behind `origin/main`, so the merged work looked unmerged.

So a script fetches a repo before an agent runs a `git` command in it, and fetches all repos when a session starts. For each repo it runs:

```bash
git fetch origin --prune --no-tags '+refs/heads/*:refs/remotes/origin/*' main:main
```

The last part, `main:main`, moves local `main` forward too. It has no `+`, so git refuses to overwrite local commits.

## How it broke

The script looked for repos in `~/Work`, the folder on my Mac. Then I moved the agents to a Linux server, where repos live in `~/work`. There `~/Work` does not exist, so the script found nothing to do and returned 0, which looks the same as success.

The command in my hook settings also ended like this, so even a real error would have been hidden:

```bash
python3 ~/scripts/git-freshness.py --mode touch 2>/dev/null || true
```

The script writes a report of what it fetched. No report file ever existed on the server, and nobody looked.

## What I changed

Agents make the mistakes now, so rules belong in the harness as hooks, defaults and checks, not in advice. A hook that fails silently enforces nothing.

1. The script now looks in both `~/work` and `~/Work`.
2. When a session starts and the script finds no repo folder at all, it writes that error into the report and exits 1. The settings still throw away the error message and the exit code, but not the report.

To check a Claude Code hook of your own, look for what it should have changed, not for its exit code. For a fetch, compare what you have with what the server has:

```bash
git rev-parse origin/main
git ls-remote origin refs/heads/main
```

Do this after someone else has pushed: start an agent session, fetch nothing by hand, then run the two lines. The same hash twice means the hook fetched. Two different hashes mean it did not. If nobody has pushed since your last fetch, the hashes match either way and prove nothing.

## The second hole

After one run of the fixed hook, 19 of the 47 branches were still behind. The first version of this post said why: git will not move a branch that is checked out, but `origin/main` is fresh, so agents should compare against that.

That was wrong. When `main` is checked out, git refuses the whole fetch, not only the `main:main` part, so `origin/main` stays old as well. The hook's own report called those repos skipped, and the post called that harmless. A test on 31 December showed the hole. The script now leaves `main:main` out when `main` is checked out.

If you have no hook at all, the rule to give your agents is: run a plain `git fetch origin`, then compare against `origin/main`, never against a local `main`.

The first fetch of a repo took 1.34 s. For the next 15 minutes the script skips the network, and a call takes under 0.1 s.
