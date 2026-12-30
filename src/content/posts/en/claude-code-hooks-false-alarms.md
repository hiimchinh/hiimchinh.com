---
title: "Claude Code hooks: 65 of 100 refusals were false alarms"
description: "Claude Code hooks refused 2,396 calls in a month. I had 100 checked, 20 from each of five hooks: 35 were right. See which to keep and which to narrow."
pubDatetime: 2026-12-31T03:12:00+07:00
tags: ["ai-agents", "claude-code", "evals"]
stance: "I would rather keep testing and improving."
audience: "Engineers who run Claude Code behind PreToolUse hooks and want to know which hooks to keep"
readerQuestions:
  - "How often is a Claude Code hook's refusal a false alarm?"
  - "Which PreToolUse hooks are worth keeping, and which need a narrower rule?"
  - "Why does a hook block a command that is safe?"
  - "How do I measure my own hooks?"
readerCheck:
  date: 2026-12-31
  full: 4
  total: 4
factCheck:
  date: 2026-12-31
  claims: 26
  verified: 20
  owner: 6
---

From 1 to 30 December, Claude Code hooks blocked 2,396 tool calls on my machine. I had 100 of them checked, 20 from each of five hooks, and 65 were false alarms. That is not the rate for all 2,396. Still, that number stings. What kind of lousy tool is this?

## Which Claude Code hooks were right

| Guard                                                | Refusals, 1 to 30 December | Right, of 20 sampled | Verdict |
| ---------------------------------------------------- | -------------------------- | -------------------- | ------- |
| Edit, commit or switch branch in the shared checkout | 366                        | 5                    | narrow  |
| `git commit -a`                                      | 205                        | 3                    | narrow  |
| Read a dotenv file                                   | 163                        | 0                    | narrow  |
| Credential in an HTTP client's arguments             | 71                         | 10                   | narrow  |
| `pgrep -f` that matches its own shell                | 22                         | 17                   | keep    |

"Right" means the command would have done what the guard exists to stop, in a place where it could do harm.

Does blocking like this even work? You should not always block. `pgrep -f` was right 17 times out of 20, so it stays. The other four need a narrower rule.

The dotenv guard stopped 0 secret leaks in 20. In 5 of those 20, the command would have printed other settings, but no secrets. Count those 5 as right and the total is 40, not 35. I left out files that hold only version numbers.

And some hooks just go. In early December I told my agents to remove one that blocked some social media sites.

## Why a PreToolUse hook blocks safe commands

The `git commit -a` guard never checks where the command runs. 16 of the 20 `git commit -a` refusals were in a worktree or a separate clone. I wrote about [that hook](/posts/claude-code-hook-blocks-git-commit-all/) in October.

Some safe commands look like dangerous ones. `grep -c` only counts lines, and the dotenv guard blocked it too.

Text in a document gets read as a command, like one `curl` line in a README.

## False alarms other people measured

| Who                                                                                                                                  | What they checked                        | Times it was right                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------- |
| [ji_ai](https://dev.to/ji_ai/claude-code-pretooluse-hook-80-of-91-secret-blocks-were-false-alarms-2hg4)                              | secrets guard, all 91 blocks in 31 days  | 11 of 91 (touched a secret file; none would have printed a credential) |
| [Nichita R.](https://nichita-r.com/blog/claude-code-hooks-warn-mode)                                                                 | secrets guard in warn mode, before fixes | 5 of 20                                                                |
| [A Flutter developer](https://producthunt.com/p/general/my-claude-code-hook-blocked-10-commands-in-a-month-all-10-were-false-alarms) | release-script guard, about five weeks   | 0 of 10                                                                |

## Count your own hook refusals

```python
import collections, glob, json, os, random
def blocks(path, *needles):
    for line in open(path, errors="replace"):
        if all(n in line for n in needles):
            try:
                content = (json.loads(line).get("message") or {}).get("content")
            except ValueError:
                continue
            yield from (b for b in content if isinstance(b, dict)) if isinstance(content, list) else ()
refused = collections.defaultdict(dict)  # reason -> {call id: transcript}
for path in glob.glob(os.path.expanduser("~/.claude/projects/**/*.jsonl"), recursive=True):
    for b in blocks(path, "PreToolUse:", " hook error: "):
        text = str(b.get("content")) if b.get("is_error") else ""
        if text.startswith("PreToolUse:"):
            reason = text.split(" hook error: ", 1)[1][:70].replace("\n", " ")
            refused[reason][b["tool_use_id"]] = path  # by id: a resumed session copies old calls
top = sorted(refused, key=lambda r: -len(refused[r]))
for reason in top[:10]:
    print(f"{len(refused[reason]):5}  {reason}")
for i in random.sample(list(refused[top[0]]), min(20, len(refused[top[0]]))):
    call = next((b["input"] for b in blocks(refused[top[0]][i], i, '"tool_use"') if b.get("id") == i), None)
    print("---", json.dumps(call, ensure_ascii=False)[:1500])
```

20 samples per guard is small. Two models did the checking, and no person has read every row. I have not measured what the guards let through. Still, I would rather keep testing and improving.

The script counts refusals by reason, then prints up to 20 random calls from the most frequent one. Read each call and mark it right or a false alarm. For the next reason, change every `top[0]` to `top[1]`. The script prints real commands, so the output can contain secrets. Claude Code deletes transcripts after 30 days by default, so run it before they are gone.

Count your own hooks and send me your numbers.
