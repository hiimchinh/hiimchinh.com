---
title: "How to make Claude Code follow a rule: a PreToolUse hook that refused git commit -a 40 times"
description: "My agents kept running git commit -a after a note told them not to. From 15 to 26 October 2026 a PreToolUse hook refused all 40 tries, and 36 times the agent's next command staged named files. How to write one for your own rule."
pubDatetime: 2026-10-28T10:51:00+07:00
tags: ["claude-code", "ai-agents", "git"]
audience: "Developers who use Claude Code or another coding agent every day and keep repeating the same instructions"
seoTitle: "Make Claude Code follow a rule with a PreToolUse hook"
seoDescription: "A PreToolUse hook refuses git commit -a and names the safe command. From 15 to 26 October 2026 it refused all 40 tries by my agents."
readerQuestions:
  - "Why can my agent ignore a rule in CLAUDE.md?"
  - "How do I write a hook that blocks a wrong command, with a working example?"
  - "Which rules should be a hook and which can stay as text?"
  - "How do I check that my hook actually blocks?"
readerCheck:
  date: 2026-12-31
  full: 4
  total: 4
factCheck:
  date: 2026-12-31
  claims: 11
  verified: 11
---

From 15 to 26 October 2026, my coding agents tried `git commit -a` 40 times, and a hook refused all 40. In 36 of those cases the agent's next command was `git add` with only its own files.

## What broke

I run several agent sessions in one checkout. On 14 October at 22:12, one of them committed a test fix with `git commit -qam`. `-a` takes every changed file, not only the agent's own: twenty of the commit's 21 files were another session's unfinished work.

## Why a text rule did not stop it

Four minutes later a memory note told agents to stage only their own files. They still ran `git commit -a` twice before the hook existed the next morning.

Claude Code's docs say why a written rule can be ignored: Claude treats CLAUDE.md "as context, not enforced configuration". A hook runs before the command and can refuse it. Make a rule a hook when a script can decide it from the command alone. A rule that needs judgment, such as "reply in Vietnamese", has to stay as text.

## The hook

Claude Code hands a `PreToolUse` hook the command as JSON on stdin. To refuse it, the hook prints a `deny` with a reason. The agent reads the reason, so the reason names the fix. This is a whole hook, for a simple rule:

```python
#!/usr/bin/env python3
import json, sys

cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")
if "--no-verify" in cmd:  # your rule
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "deny",
        "permissionDecisionReason": "Do not skip the git hooks. Fix what they report.",
    }}))
```

A text search like this also fires on a commit message that mentions the words. For `git commit -a` I split the command the way a shell does, so a message about `-a` passes. The script is [block-commit-all.py](/code/claude-code-hook-blocks-git-commit-all/block-commit-all.py), a shorter version of the hook that refused the 40 tries. To install it, or your own under another name:

1. Save it as `~/hooks/block-commit-all.py`. Do this first: if the file is missing, Python exits with code 2, and Claude Code then refuses every Bash command.
2. Add this to `~/.claude/settings.json`. If you already have a `PreToolUse` list, add only the inner `{ "matcher": … }` entry to it:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/hooks/block-commit-all.py"
          }
        ]
      }
    ]
  }
}
```

## Check that it blocks

For `block-commit-all.py`, the first command must print a `deny` and the second must print nothing:

```bash
echo '{"tool_input":{"command":"git commit -qam x"}}' | python3 ~/hooks/block-commit-all.py
echo '{"tool_input":{"command":"git commit -m x"}}' | python3 ~/hooks/block-commit-all.py
```

That tests the script. To test that Claude Code runs it, ask a new session, in a throwaway repo, to run `git commit -am test`; it must fail with your reason. For your own hook, do the same with a command it must refuse and one it must allow.

## What it misses

- `git add -A` or `git add .` followed by `git commit -m x` passes, and it sweeps in the same files. So does `git commit .`. If your agents do that, they need their own rule.
- `bash -c 'git commit -am x'` passes, because the script reads the quoted text as one word. It is a text check, not a shell, so an agent that wants to get around it can.
- It also blocks `-a` in a worktree that only one session uses, where `-a` is safe.

My order for any rule: make it the default, else block it with a hook, else fail it in CI, and only then write it down.
