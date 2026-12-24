---
title: "One customer, one ERP: what we built, removed and broke"
description: "22 staff at a manufacturing business now run orders, stock and delivery in an ERP that did not exist before March 2026. A new order takes a median of 52 seconds. Three modules were deleted within a month, one migration caused 50 minutes of downtime, and one database setting made the order list take 67 seconds."
pubDatetime: 2026-12-24T15:00:00+07:00
draft: true
tags: ["erp", "case-study", "postgres"]
stance: "Run it, measure it, change it; do not debate it up front."
audience: "Hiring teams for forward-deployed and customer-facing engineers who want to see one customer project end to end"
readerQuestions:
  - "What did the customer have before, and what do staff use now?"
  - "What did the team remove or decide against after seeing real use?"
  - "What broke in production, and what changed afterwards?"
  - "How were the numbers measured, and what was not measured?"
---

<!-- DRAFT NOTES
Owner to confirm (OWNER rows in the ledger):
1. Before the ERP: a till app (KiotViet) for walk-in sales, and no record of other orders, customers or debts.
2. You walked through the production steps with the customer yourself.
3. Nobody at the customer asked for full matching of transfers. True?
4. The July deletion: the reason in the text comes from pull request 439. Is it how you remember it?
5. The loudspeaker that announces incoming payments, and your decision of 10 September.
-->

When I started, this manufacturer had a till app for walk-in sales. Its other orders, its customers and their debts were not on record anywhere; it only wrote down what it spent. Today 22 of its staff work in the ERP built by my company, HC Labs, and a new order takes a median of 52 seconds to enter.

I own the architecture and the releases, and I work with the customer directly. The customer is not named here.

## What we built

Orders, stock by lot, delivery, e-invoices and bank feeds, in one web app that staff install on phones and tablets. The first commit was on 14 March 2026. Staff have entered orders in it every day since 7 July 2026. The stack is Go, PostgreSQL, React and TypeScript.

## What we removed

In the first survey I went through production step by step: who does it, what they weigh, what they write down. From that I proposed a separate record for each production step. We had built three of them by 1 July.

On 15 July we deleted all three, about 6,400 lines net. Each record said how much of a lot a step had used, but that number was an estimate split by proportion. Nobody had weighed it. The goods-in and goods-out slips that staff already filled in now point at each other, and that shows which lots went into which.

Run it, measure it, change it; do not debate it up front.

## What we decided against

In September an AI summary of our own metrics said that few bank transfers were matched to an order, and ranked fixing that first. I said no. The customer already has a loudspeaker for incoming payments, and orders come in all day. Full matching would have been more work for staff, and nobody there had asked for it.

## What broke

**25 August, about 50 minutes down.** A migration passed on staging, where the table it touched was empty, and failed on production data. Since 8 September every new migration first runs in CI against a restored production backup, on the customer's own server.

**15 December, an order list that took 67 seconds.** PostgreSQL was compiling 96 functions to answer a query that read very little data. Each completed stock-out also told every open screen to reload the list at once. I turned JIT compilation off for the app's connections and merged the reloads.

| Order list response | 15 Dec, 16:18 to 16:26 | 24 Dec, 13:41 to 13:59 |
| ------------------- | ---------------------- | ---------------------- |
| Median              | 2.6 s                  | 0.02 s                 |
| 90th percentile     | 41 s                   | 0.10 s                 |
| Slowest             | 67 s                   | 0.34 s                 |

**Releases that dropped requests.** On 7 September, 7 of 930 probe requests failed during a production release. I changed releases so the new version starts first and takes over the traffic: 0 of 897 failed on staging that day. The production release I checked on 18 November had no server error.

## How I measured

- **22 staff:** accounts active in the 28 days to 24 December 2026, without our own accounts and shared ones. In the 28 days to 19 November it was 27.
- **52 seconds:** the median from opening the order form to saving it, 1 to 24 December. In each month since September it was between 50 and 53. One order in ten takes more than two minutes.
- **Order list:** the server log of that one request, in the two windows shown.
- **Releases:** a script that sends requests from start to end of a release; for 18 November, the web server's access log.
- **Not measured:** how long an order took before the ERP. So I claim no time saved.
