---
title: "A dotfiles auto-commit deleted three of my agents' 28 rules. What stops it now"
description: "On 23 September 2026 a 15-minute auto-commit pushed a stale copy of my agents' rule folder: 3 of 28 rules deleted, 12 rolled back. Why my first guard did nothing, and the check that now refuses a stale copy."
pubDatetime: 2026-10-31T23:25:00+07:00
readerCheck:
  date: 2026-12-31
  full: 4
  total: 4
factCheck:
  date: 2026-12-31
  claims: 19
  verified: 18
  owner: 1
tags: ["ai-agents", "git", "dotfiles"]
audience: "Developers who keep their coding agents' rules (CLAUDE.md, AGENTS.md, rule files) in a dotfiles repo that a job commits and pushes automatically"
seoTitle: "How a dotfiles auto-commit deleted 3 of my agents' rules"
seoDescription: "A 15-minute auto-commit pushed a stale copy of my agents' rule folder: 3 of 28 rules deleted, 12 rolled back. What happened, and the check that stops it."
readerQuestions:
  - "How do I stop an auto-commit job from pushing a broken copy of my agent rules?"
  - "Why did my check not run before chezmoi committed?"
  - "How can a script tell an edited file from one copied in by rsync or a restore?"
  - "What does the guard miss?"
---

On 23 September 2026 at 01:20, a 15-minute auto-commit job pushed a stale copy of my coding agents' rule folder: 3 of 28 rules deleted, 12 rolled back to older text. A guard now checks every auto-commit and refuses one that looks like that.

## How it happened

My agents read their global rules from `~/.agents/rules`. On my server, `~/.agents` is a symlink into the git repo where chezmoi keeps my dotfiles. A timer on that server ran every 15 minutes: `chezmoi re-add` to copy live files into the repo, then commit, then push. Every machine pulls that repo and regenerates each agent's rule files from it.

- **01:18** A sync script on my laptop copied its own older `~/.agents` over the server's with `rsync -az --delete`. Through the symlink, that deleted and overwrote files in the repo.
- **01:20** The timer committed and pushed the damage: 30 files.
- **01:23** The loss showed up while a new rule was being added.
- **01:28** `git revert` restored all 28.

## Why my first guard did nothing

The first guard I added that night ran after `re-add`, so it never saw the change. chezmoi's `git.autoCommit = true` with `autoPush = true` made `re-add` itself commit and push. In a test at 01:50, chezmoi pushed a deleted rule before the guard ran.

## What stops it now

1. chezmoi's `autoCommit` and `autoPush` are `false`, so the timer's script is the only thing that commits by itself.
2. That script runs the guard after `git add -A` and before the commit. The guard refuses a deleted or renamed rule, more than 15 changed files, a file of 20 lines or more that shrank below half, and a modified file whose mtime is older than its last commit.
3. The laptop script now refuses to push agent files to a machine that chezmoi manages.

The mtime check catches copies. `rsync -a`, `rclone` or a restore keeps the old mtime; a real edit has a new one. You can run that one check on your own repo, on Linux, from the repo root after `git add -A`. It prints nothing when all is well:

```bash
git -c core.quotePath=false diff --cached --diff-filter=M --name-only | while read -r f; do
  [ "$(stat -c %Y "$f")" -lt "$(git log -1 --format=%ct -- "$f")" ] && echo "stale copy? $f"
done
```

The [full guard](/code/dotfiles-autocommit-deleted-agent-rules/guard.sh) is 67 lines, and [this script](/code/dotfiles-autocommit-deleted-agent-rules/demo-stale-copy.sh) replays the failure in a throwaway repo. There the guard prints `BLOCKED`, names each bad file and exits 1.

## What it costs

- An intended mass change, such as renaming many rules, is blocked too. I run the sync once by hand with `CHEZMOI_SYNC_ALLOW_MASS=1` after reading `git diff --cached --stat`.
- A copy that sets new mtimes, such as `cp` without `-p`, passes the mtime check. So does an old text that was saved after the last commit of that file. If such a copy trips none of the other checks, the guard lets it through.
