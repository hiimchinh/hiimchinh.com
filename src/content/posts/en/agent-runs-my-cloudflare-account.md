---
title: "An AI agent ran my Cloudflare account for five weeks: 184 actions, 23 with an approval on record"
description: "From 27 September to 1 November 2026 a coding agent ran 184 logged actions on my Cloudflare account; 23 of them carried an approval quote. The guardrails, the exposed token that had to be replaced, and why the approval is the weakest part."
pubDatetime: 2026-11-08T09:13:00+07:00
readerCheck:
  date: 2026-12-31
  full: 5
  total: 5
tags: ["ai-agents", "cloudflare", "opentofu", "security"]
audience: "Engineers who let a coding agent change their DNS and Cloudflare settings and want guardrails that hold"
seoTitle: "An AI agent ran my Cloudflare account for five weeks"
seoDescription: "In five weeks a coding agent ran 184 logged actions on my Cloudflare account. The guardrails, the audit log, and the exposed token I had to replace."
readerQuestions:
  - "Is it safe to give an AI agent a Cloudflare token with almost full account access?"
  - "What stops the agent from deleting a zone or turning off the proxy?"
  - "Does this setup apply to me if several people share the Cloudflare account?"
  - "Which guardrails had holes at first?"
  - "Can I trust that the approvals in the log are really mine?"
factCheck:
  date: 2026-12-31
  claims: 28
  verified: 22
  owner: 6
---

From 27 September to 1 November 2026, a coding agent ran 184 logged actions on my Cloudflare account: 48 OpenTofu applies and 136 raw API calls, 113 of them cache purges. 23 actions carried an approval quote in the log, a line I am supposed to have typed; the other 161 needed none.

## Why I handed it over

Until then I made every Cloudflare change by hand. On 27 September a DNS record kept pointing at a server I had already moved away from, for hours. The agent had handed the DNS step to me, and nobody checked back. That evening I gave the agent account-wide tokens.

This setup fits one person, a few zones and an agent that already writes the infrastructure code. If several people share the account, you need per-person audit and SSO first.

## The guardrails

1. **Three tokens, locked to the IP of one build server.** One only creates tokens, one does the work, one only reads. The working token cannot create tokens or change billing or account settings.
2. **One wrapper script for every change.** It runs only on that server and refuses to apply code that is not committed and pushed.
3. **Most of the account is OpenTofu code**, changed by pull request: 56 merged PRs from 28 September to 1 November, 44 merged by the agent's bot account.
4. **Risky changes need a quote.** Deleting anything except a DNS record, turning a record's proxy off, or changing SSL or TLS settings or an existing firewall ruleset requires `--owner-approved "<quote>"`. So does almost any raw API call that writes. The quote goes into the audit log.
5. **A hook in the agent** refuses commands that load the working token directly, around the wrapper.
6. **A nightly job** checks the tokens and looks for changes made outside the code. From 26 October to 2 November it ran 9 times: 7 clean, 2 with differences.

## What broke

- **The token was visible to other users on the server.** The first wrapper passed the token to `curl` as an argument, and every local user could read the arguments of a running process. 3 CI runner accounts shared that server, so the IP lock did not cover them. I replaced all three token values on 28 September, in three minutes. Since 18 October a hook also refuses commands that pass a secret that way.
- **The IP lock held only IPv4.** The server reaches the API over IPv6, so calls failed with error 9109 until the lock got the IPv6 /64.

## The trade-off

Is it safe? Safe enough for one person who reads the audit log; not a set-and-forget setup. A token with near-full account rights sits on a shared build server. The hook matches command patterns; it is not a sandbox.

The weakest part is the approval. The wrapper only checks that a quote exists, so it cannot tell my words from words the agent wrote. The 23 approvals used 13 distinct quotes. To know they are real, match each quote to a message you actually sent.
