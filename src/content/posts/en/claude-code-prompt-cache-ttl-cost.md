---
title: "Claude Code prompt cache: 1 hour or 5 minutes? A replay of 49 days of my transcripts"
description: "On a subscription, leave the defaults. On 49 days of my Claude Code transcripts, a 5-minute cache would raise the main thread's input cost 48.3%, and a 1-hour cache would save subagents 4.3%. Messaging old subagents with huge contexts wasted more."
pubDatetime: 2026-11-08T09:14:00+07:00
readerCheck:
  date: 2026-12-31
  full: 5
  total: 5
tags: ["ai-agents", "claude-code", "cost", "prompt-caching"]
audience: "Engineers running Claude Code with subagents every day who want to cut cost or usage-limit hits"
seoTitle: "Claude Code prompt cache: 1 hour or 5 minutes?"
seoDescription: "On 49 days of my transcripts at API prices, a 5-minute cache raises the main thread's input cost 48.3%; a 1-hour cache cuts the subagents' by 4.3%."
readerQuestions:
  - "Should I set Claude Code's prompt cache TTL to 1 hour or 5 minutes?"
  - "What else wastes money in a Claude Code setup with subagents?"
  - "Does this apply to me if I only use the main thread and no subagents?"
  - "Did the changes reduce usage-limit hits?"
  - "How do I check which cache TTL my own Claude Code writes?"
factCheck:
  date: 2026-12-31
  claims: 28
  verified: 28
---

On a Claude subscription, leave Claude Code's prompt cache at its defaults: 1 hour on the main thread, 5 minutes on subagents. I replayed 49 days of my transcripts at API prices. A 5-minute cache would raise the main thread's input cost by 48.3%, and a 1-hour cache would save only 4.3% on the subagents' input.

The waste worth fixing was elsewhere: sending a new message to an old subagent that already held more than 300k tokens of context. After a hook started refusing that, it fell from 3.5% to 0.38% of subagent spend.

## Does this apply to you?

- **Claude Code with subagents, used for hours a day:** yes.
- **Main thread only, no subagents:** only the cache result applies.
- **An API key or paid extra usage:** there the main thread [defaults to 5 minutes](https://code.claude.com/docs/en/prompt-caching). If you pause between turns like I do, the first result says to set it to 1 hour.
- **Short sessions without pauses over 5 minutes:** the setting barely matters; a 5-minute cache rarely expires between your turns.

## Why the main thread needs the hour

Claude Code caches your conversation so the next turn can read it cheaply. When the cache expires, the next turn pays to write it again. I often pause for 5 to 60 minutes between turns. With a 5-minute cache every such pause means a full rewrite; with a 1-hour cache it is a cheap read. For subagents the longer cache made little difference.

## Results, 49 days

| Change                                                 | Effect on cost        |
| ------------------------------------------------------ | --------------------- |
| Main thread: 1 hour → 5 minutes                        | +48.3% of its input   |
| Subagents: 5 minutes → 1 hour                          | −4.3% of their input  |
| New subagent instead of resuming one above 300k tokens | −8.72% of their spend |

The replay covers 3 September to 21 October 2026. It prices each call at API list prices, which is not what a subscription bills. For the last row it assumes the new subagent re-reads 100k tokens and gets a 5k brief.

In the latest 14 days, to 3 November, the answer was the same with smaller numbers: +19.39% for the main thread and −1.58% for subagents. The replay does not show why the main-thread number dropped.

## What I changed

I kept both cache defaults and added a hook. It refuses a message to a subagent that holds more than 300k tokens, unless the subagent was active in the last 60 seconds or the agent writes down why it must keep that context. Otherwise the agent starts a new one with a short brief.

This waste had already shrunk before the hook: 8.72% over the 49 days, 3.49% in the last 14 of them. So the fair comparison is with those 14 days:

| 14 days                           | Before the hook | After        |
| --------------------------------- | --------------- | ------------ |
| Extra cost of such messages       | $19.47 a week   | $0.63 a week |
| Share of subagent spend           | 3.49%           | 0.38%        |
| Usage-limit errors in transcripts | 24              | 33           |

The second period starts one day before the hook. My total subagent spend also fell between the two periods, so the hook may not explain all of the drop in dollars. And I saw more usage-limit errors, not fewer: the replay prices dollars, and says nothing about limits.

## Check which cache your Claude Code writes

This sums the cache tokens in every transcript changed in the last 14 days. It needs `jq`, only reads files, and took under two minutes on my large history:

```bash
cd ~/.claude/projects
find . -name '*.jsonl' -mtime -14 -print0 | xargs -0 cat |
  jq -r 'select(.message.usage.cache_creation) | [.message.id,
    (if .isSidechain then "subagent" else "main" end),
    .message.usage.cache_creation.ephemeral_1h_input_tokens,
    .message.usage.cache_creation.ephemeral_5m_input_tokens] | @tsv' |
  awk '!seen[$1]++ {h[$2]+=$3; m[$2]+=$4}
    END {for (k in h) printf "%-8s 1h=%d 5m=%d\n", k, h[k], m[k]}' | sort
```

My output on 31 December 2026 shows the defaults, 1 hour on the main thread and 5 minutes on subagents:

```text
main     1h=415618606 5m=0
subagent 1h=0 5m=266825873
```
