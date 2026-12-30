---
title: "One customer, one ERP: what we built, removed and broke"
description: "22 staff at a manufacturing business now run orders, stock and delivery in an ERP that did not exist before March 2026. A new order takes a median of 52 seconds. Three modules were deleted within a month, one migration caused 50 minutes of downtime, and a database setting with a burst of reloads made the order list take up to 67 seconds."
pubDatetime: 2026-12-24T15:10:00+07:00
draft: true
tags: ["erp", "case-study", "postgres"]
stance: "Run it, measure it, change it; do not debate it up front."
audience: "Hiring teams for forward-deployed and customer-facing engineers who want to see one customer project end to end"
seoDescription: "22 staff at a manufacturing business run orders, stock and delivery in an ERP that did not exist before March 2026. What we built, removed and broke."
readerCheck:
  date: 2026-12-24
  full: 4
  total: 4
readerQuestions:
  - "What did the customer have before, and what do staff use now?"
  - "What did the team remove or decide against after seeing real use?"
  - "What broke in production, and what changed afterwards?"
  - "How were the numbers measured, and what was not measured?"
factCheck:
  date: 2026-12-24
  claims: 17
  verified: 14
  owner: 3
---

When I started, this manufacturer had a till app for walk-in sales. Its other orders, its customers and what they owed were not on record. Today 22 of its staff work in the ERP built by my company, HC Labs, and a new order takes a median of 52 seconds to enter.

I led it from the first survey through architecture to releases. The customer is not named here.

## What we built

Orders, stock by lot, delivery, e-invoices and bank feeds, in one web app that runs on phones and tablets. The first commit was on 14 March 2026, and staff have entered orders every day since 7 July. The stack is Go, PostgreSQL, React and TypeScript.

## What we removed

In the first survey I went through production step by step: who does it, what they weigh, what they write down. So I proposed a separate record for each step, and we had built three by 1 July.

On 15 July we deleted all three modules. The pull request removed about 6,400 lines net. Each record said how much of a lot a step had used, but that was a guess by proportion; nobody had weighed it. Staff already filled in one slip when goods left a store and another when they came in. Those slips now link to each other, so a lot can be traced back.

That is how I work. Run it, measure it, change it; do not debate it up front.

## What we decided against

In September an AI summary of our own metrics said that few bank transfers were matched to an order, and ranked fixing that first. I said no. The customer already has a loudspeaker that announces incoming payments. Full matching meant more work for staff, and nobody there had asked for it.

## What broke

**25 August, about 50 minutes down.** A migration passed on staging, where the table it touched was empty, and failed on production data. Since 8 September every new migration first runs in CI against a restored production backup, on the customer's own server.

**15 December, an order list that took up to 67 seconds.** PostgreSQL was compiling 96 functions to answer a query that read little data. Each completed stock-out also made the connected screens reload their order queries at once. I turned JIT compilation off for the app's connections and combined reloads that arrive together.

| Order list response | 15 Dec, 16:18 to 16:26 | 24 Dec, 13:41 to 13:59 |
| ------------------- | ---------------------- | ---------------------- |
| Median              | 2.6 s                  | 0.02 s                 |
| 90th percentile     | 41 s                   | 0.10 s                 |
| Slowest             | 67 s                   | 0.34 s                 |

**Releases that dropped requests.** On 7 September, 7 of 930 probe requests failed during a production release. I changed releases so the new version starts first and takes over the traffic: 0 of 897 failed on staging that day. The production release of 18 November had no server error either, but it ran at night with little traffic.

## How I measured

- **22 staff:** accounts active in the 28 days to 24 December 2026, excluding ours and shared ones. In the 28 days to 19 November it was 27.
- **52 seconds:** the median from opening the order form to saving it, 1 to 24 December. Every month since September it was 50 to 53. One order in ten takes more than two minutes.
- **Order list:** the server log of that request in both windows.
- **Releases:** a script that sends requests throughout a release; for 18 November, the web server's access log.
- **Not measured:** a busy daytime release, and how long an order took before the ERP. So I claim no time saved.
