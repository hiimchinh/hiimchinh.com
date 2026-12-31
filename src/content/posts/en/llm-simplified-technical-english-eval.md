---
title: "Does a Simplified Technical English prompt make LLM output shorter? Ten runs each"
description: "Asking Claude Sonnet to write in Simplified Technical English cut words per sentence from 14.3 to 7.8 over ten runs each. The answers were not shorter, 287 words against 280, and four of ten left out a warning."
pubDatetime: 2026-10-31T23:20:00+07:00
readerCheck:
  date: 2026-12-31
  full: 5
  total: 5
factCheck:
  date: 2026-12-31
  claims: 8
  verified: 8
tags: ["llm", "prompting", "evals"]
audience: "Engineers who have an LLM or agent write runbooks, handoffs or reports for people and want them easier to read"
seoTitle: "Does Simplified Technical English shorten LLM output?"
seoDescription: "I asked Claude Sonnet to write in Simplified Technical English and counted the words. The sentences got shorter; the answers did not."
readerQuestions:
  - "Does asking an LLM to write in Simplified Technical English make its output shorter?"
  - "What prompt do I use to get ASD-STE100 style output from an LLM?"
  - "Does Simplified Technical English make the model drop technical detail?"
  - "Was this tested in a language other than English?"
  - "How do I check whether a style prompt worked on my own outputs?"
---

Asking Claude Sonnet to write in Simplified Technical English cut the average sentence from 14.3 to 7.8 words over ten runs per prompt. It did not make the answers shorter: they averaged 287 words against 280 without the instruction.

Simplified Technical English (ASD-STE100) is a writing standard for manuals: short sentences, one idea in each, active voice.

## The prompt

```text
Write it about 80% of the way to ASD-STE100 (Simplified Technical English): short sentences (procedural max 20 words, descriptive max 25), one idea per sentence, active voice, simple tenses, one meaning per word, write instructions as numbered imperative steps, put warnings before the step they apply to. Technical names (timestamptz, AT TIME ZONE, SQL) are allowed as technical names.
```

In my test it stood right after the task and before the topic. In the last sentence, put the technical names of your own topic.

## What it does to the text

I gave both prompts the same task and the same length, about 250 to 350 words: explain why `timestamptz` on a UTC server gives wrong day labels for a business in Vietnam. These are the openings of the first run of each.

Without the instruction:

> `timestamptz` doesn't store a time zone. It stores an instant, normalized to UTC, and converts it on input and output using the session's `TimeZone` setting. The instant is correct. The problem starts when you turn it into a calendar day, because "which day?" depends on where the business is.

With it:

> `timestamptz` stores an instant, not a local date and not the original time zone. PostgreSQL converts the value to the session `TimeZone` for display. If that zone is UTC, then `created_at::date` and `date_trunc('day', created_at)` use UTC days.

## Results

| Mean of 10 runs                 | Plain prompt  | With the instruction |
| ------------------------------- | ------------- | -------------------- |
| Words, code left out (range)    | 280 (269–301) | 287 (251–328)        |
| Words per sentence              | 14.3          | 7.8                  |
| Sentences over 20 words         | 2.7           | 0                    |
| Runs with all six facts I check | 10 of 10      | 6 of 10              |

The last row is the price. I listed six facts a correct answer needs, such as the right SQL function and the right way to write a date range. Four of the ten answers with the instruction never mention 23:59:59, the classic wrong way to end a day in a query. All ten plain answers do. If a detail must be in the text, name it in the prompt.

## I got this wrong twice

On 4 October I ran each prompt once and saw 20% fewer words. Later runs did not repeat it.

On 29 October I ran each prompt five times and published here that no facts were lost. But Claude Code had loaded my own instruction files into every run, and those already asked for short sentences and covered this very topic. On 31 December I ran it again without them. That is the test above.

So before you compare two prompts in Claude Code, turn your own instructions off: `claude -p --setting-sources ""`.

## Try it on your own text

I tested one topic, one model and English only. For another language I cannot say whether it helps; test it first.

1. Write down the facts a correct answer must contain.
2. Run both prompts ten times each, with your own instructions off. One run misled me.
3. Compare sentence length, word count and missing facts. The [prompts, the commands and the counting script](/code/llm-simplified-technical-english-eval/README.md) are ready to copy.
