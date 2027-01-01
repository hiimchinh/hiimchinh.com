# hiimchinh.com — agent guide

Personal site of Chinh Hoang: a blog and a portfolio. Astro 7 on the AstroPaper
theme, deployed as static assets to Cloudflare Workers.

## Commands

| Task | Command |
|---|---|
| Install | `corepack pnpm install --frozen-lockfile` |
| Dev server | `pnpm dev` |
| New post | `pnpm new-post "Title"` (add `--vi` for a Vietnamese post) |
| Unit tests | `pnpm test` |
| Build | `pnpm build` (runs `astro check`, builds, indexes search) |
| Build contract | `pnpm test:build` (after `pnpm build`) |
| Lint / format | `pnpm lint`, `pnpm format` |

pnpm comes from `packageManager` in `package.json` through corepack. Never install
another pnpm globally and never commit a lockfile written by another version.

## Content

- Posts: `src/content/posts/en/<slug>.md`. English is the primary language.
- A Vietnamese translation uses the same file name under `src/content/posts/vi/`.
  Without one, `/vi/posts/<slug>/` shows the English post with a notice and a
  canonical link to the English URL.
- A post written only in Vietnamese lives only in `vi/` and is listed only under `/vi/`.
- The body of a project file is its page. `cover` is a screen with simulated
  data, or a public page with `simulated: false`. `featured: true` puts a project on
  the home page of its language; `cta` is its way out from there. Every link to one
  of our own sites goes through `src/utils/out-link.ts`: `utm_campaign` is the page,
  `utm_content` the spot. A link inside a post carries its own tags.
- Directories (`src/data/directories.ts`): our own public tools (owner, 31 December
  2026: they are there to send people and links to us). Each has its page at
  `/directories/<slug>/` with one plain link out. The OCOP score, Thuế Hộ
  and software prices belong to hclabs.co, not here. Marks in front of a name: `src/data/logos.ts`.
- Quick answers (`/faq/`): `src/data/faq.ts`. Findings on the
  home page: `src/data/findings.ts`; each number must appear in its post.
- Projects (portfolio): `src/content/projects/en/<slug>.md`, sorted by `order`.
  The Vietnamese card uses the same file name under `src/content/projects/vi/`.
- About page: `src/content/pages/{en,vi}/about.md`. Home hero: `src/data/home.ts`.
- Language (owner, 1 January 2027): a reader in Vietnam who opens an English page
  lands on the same page under `/vi/` (`worker/index.ts`). The language switch
  saves their choice in the `lang` cookie for a year, and that choice wins.
- UI strings: `src/i18n/lang/{en,vi}.ts`. Add a key to `src/i18n/types.ts` first.
- Frontmatter is validated by `src/content.config.ts`; a wrong field fails the build.
- New posts start with `draft: true`. Remove it to publish.

## Who the blog is for

Owner decision 27 October 2026: the blog supports Chinh's move to an AI agent
engineer role. Reader statement:

> For engineering leads putting AI agents into real operations: what I built,
> what it measured, what broke, and what it cost.

Since 31 December 2026 (owner) the English site leads to Outbound Dept first and
Colliedesk second, so some posts speak to B2B founders instead: finding buyers and
writing to them, with real numbers and what failed. Such a post ends on Outbound
Dept with a link that carries `utm_source=hiimchinh`; a post on support or
self-hosting may end on Colliedesk. One post leads to one place.

Hiring teams for these roles look for agents that run unattended, evals with a
baseline and numbers, error analysis from real traces, cost and latency
trade-offs, production guardrails and short clear writing (research:
`plans/reports/research-261027-1335-blog-ai-agent-engineer-audience-and-qc.md`
in the owner's workspace). Generic explainers ("What is an AI agent", "Top N
frameworks") are filler; never write them.

Each idea has a `format`. Target mix of published posts:

| Format | Share | Series | Shape |
|---|---|---|---|
| `field-report` | 40% | agents-in-production | what the agent does, metric before/after, what failed |
| `eval` | 20% | agents-in-production | assertion or judge, baseline, numbers, a surprising result |
| `incident` | 15% | either | timeline from logs, root cause, the guardrail added |
| `cost` | 15% | agents-in-production | $ per task, latency, model migration with numbers |
| `til` | 10% | either | under 300 words, one thing learned |

## Quality gates

A draft reaches the owner only after gates 0–4 pass. Record each result.

0. **Proof.** Write only ideas with `proof` ≥ 4: real numbers, outputs or a
   mistake from the owner's own work. Otherwise pick another idea.
1. **Evidence.** List every factual claim (number, output, date, behaviour,
   quote) in the private ledger `blog-ideas/claims/<slug>/ledger.md`, each
   with its source and, for a count or a measurement, the script and exact
   command that reproduce it (kept in the same folder) and the time window
   ("as of 27 October 2026 13:40 +07"). The post states the same window.
   Proof stays in the ledger: a script, log or output that only shows the work
   happened never goes in the post. Then
   a fresh subagent on a different model from the writer audits: it gets the
   post, the sources and the commands, but not the writer's verdicts. It must
   open each source and rerun each command; "not recomputed" is UNSUPPORTED.
   It marks each claim VERIFIED, UNSUPPORTED or WRONG. Fix or cut until every
   claim is VERIFIED, except a claim whose only source is the owner (his
   memory, a log on his own machine, a note that retells it): mark it OWNER.
   The ledger table's last column holds the status, `VERIFIED` or `OWNER`.
   Write `factCheck` with
   `node scripts/fact-check-count.mjs <ledger.md> <post.md>`, never by hand;
   the build fails unless `verified + owner = claims`. The owner must
   confirm every OWNER claim before he approves the post.
2. **Privacy.** No customer, company, product, server host name, internal
   price or secret. `tests/restricted-references.test.ts` checks names; the
   writer checks the rest.
3. **Slop.** `tests/slop-phrases.test.ts` fails on stock AI phrases, the
   "it's not X, it's Y" frames and more than one em dash. Also
   follow `blog-ideas/STYLE.md`, which grows from the owner's edits.
4. **Reader and judge.** The AI-reader check ("Writing a post", step 6) must
   be FULL. Then a fresh subagent on a different model answers yes or no:
   (a) is the result in the first two sentences, (b) is there a number before
   and after, (c) is there a failure or surprise, (d) is there a cost, time or
   trade-off, (e) can 20% of the words go without losing a fact, (f) does the
   post argue its `stance`, a position a competent engineer could disagree
   with? Pass is yes to a–d and f where they apply and no to e. (g) For each code block: can the reader run it, check
   their own machine with it, or see one idea faster than in a sentence? A
   block that fails (g) becomes a sentence, a linked file or nothing. Put the
   answers in the PR body.
5. **Owner edit.** At publish, run
   `node scripts/edit-ratio.mjs <draft at review> <published>` and record
   `ownerEditRatio` in the idea. Turn each owner edit into one rule in
   `blog-ideas/STYLE.md` ("Learned from edits"). The ratio must fall week by
   week; never lower gates 0–4 to make it fall.

## Writing a post

Every post since 14 October 2026 follows this flow. The build fails on a
published post that skips it (`src/utils/post-standards.ts`, checked in the
content schema and `tests/post-standards.test.ts`).

Ideas come from the private inbox `hiimchinh/blog-ideas` (editor at
`/admin/ideas/`). Its `AGENTS.md` holds the ranking rubric; pick the highest
`priority` with `status: next`, and set the idea's `post` and `status` as the
post moves.

1. **Pick one reader.** Write `audience` in one line, e.g. "Developers with a
   static site on Netlify who want to move it to Cloudflare Workers".
2. **Pick the owner's stance.** One position of his from the list in
   `blog-ideas/STYLE.md` that the evidence supports, in `stance`, said with
   the same sentence in the text; its source is a row in the claims ledger.
   Never invent one; a new stance is a `DRAFT NOTES` question. The build
   fails on a post from 10 November 2026 without it.
3. **List their questions.** At least 3 in `readerQuestions`, phrased as that
   reader would ask an AI assistant. A how-to post includes one "does this
   apply to me?" and one "how do I check it worked?"; any other post does so
   only when the reader can run the check on their own machine.
4. **Write the draft** in the online editor at `/admin/` (Sveltia CMS,
   `public/admin/config.yml`; saving opens the PR of step 5 on branch
   `cms/posts/<slug>`) or with `pnpm new-post "Title"`. It stays
   `draft: true`. Style:
   a description that states the result. A how-to post also has a task-shaped
   title ("How to …"), a "Does this guide apply to you?" section (what does not
   carry over) and numbered steps with commands the reader can run. Any other
   post tells what happened, what it means for the reader and what changed. At
   most 30 lines of code in a post and 15 in one block (the tests fail above
   that); longer code goes in `public/code/<slug>/` with a link. Facts come
   from the owner or from verified sources; never invent numbers. Notes for the
   owner go in an HTML comment starting with `DRAFT NOTES`.
   Give a post `seoTitle` (≤ 60 characters) when its title is longer, and
   `seoDescription` (70–160) when its description is; both may only restate
   checked facts from the post, and they change when those facts change.
5. **Open a PR.** CI comments a preview link where the draft is visible.
6. **Run the AI-reader check.** Spawn a fresh subagent whose only source is the preview Markdown (use `sonnet`: `haiku` graded the
   same text 3/4 and 4/4 on different runs),
   `https://pr-<n>-hiimchinh-com.ch-nh.workers.dev/posts/<slug>.md`. It answers
   each `readerQuestions` entry and grades it FULL (a quoted sentence answers
   the whole question), PARTIAL or NONE. Fix the post and re-run with a new
   subagent until every question is FULL. Then a second fresh subagent, with
   only the page and started without the owner's instruction files, reads it as
   the `audience` and lists where it got lost or skipped and what it did with
   each code block. Fix by cutting first; never add a block to turn a question
   FULL.
7. **Record the result** in `readerCheck` (`date`, `full`, `total`).
8. **Publish** after the owner approves: remove `draft: true` and the
   `DRAFT NOTES` comment, merge. CI ("Owner approval") fails on any pull
   request that publishes a post or changes a published one until the owner's
   account approves its head commit, unless the owner opened it. When the
   owner approves in chat or in `/admin/`, record it after the last commit
   with `GITHUB_AS_OWNER=1 gh pr review <pr> --approve --body "<his words>"`.

## Daily cadence: the agent drafts, the owner writes the opinion

Owner decisions 27 October 2026 (one post a day, drafted by an agent) and
12 November 2026 (drafts live in his Obsidian vault; he writes the opening and
the opinion himself; marking a draft done publishes it, with no pull request
to approve). A scheduled job runs the steps below every morning
(06:30 Asia/Ho_Chi_Minh).

Where drafts live: `HC/blog-drafts/<slug>.md` in the second-brain repo
(`~/work/second-brain`, private). The note is the post file plus vault keys:

- `status`: `draft` while it waits; the owner sets `done`; the publisher
  writes `published` (with `url`) or `blocked` (with the reason in `blocked`).
- `locale`: `en` (default) or `vi`.
- `> [!todo] Chính viết: mở bài` and `> [!todo] Chính viết: quan điểm`: the
  two slots the owner writes. Under each, in the callout, the agent lists the
  facts and the stance from `blog-ideas/STYLE.md` the slot can use, never a
  finished paragraph. The publisher refuses a draft while any `[!todo]`
  callout is left.
- `> [!question] Xác nhận`: the OWNER claims. Marking the draft done confirms
  them; the publisher removes the callout.

Publishing is `scripts/vault-publish.sh`, run every 5 minutes by
`blog-vault-publish.timer` on home-cook (units in `hclabsco/tooling`
`systemd/`). For each `status: done` note it writes the post with
`scripts/vault-draft.mjs` (`ownerDone` set, `pubDatetime` set to now, vault
keys and `draft` removed), opens a pull request as the owner's account, waits
for CI, merges, and writes `status: published` and `url` back to the note. Run
it at once with `ssh home-cook systemctl --user start blog-vault-publish`
when the owner says "done" in chat. Posts with `ownerDone` are exempt from the
slop, word-limit and stance-in-text tests: those gate the agent's draft, and
the owner's own words are final. The page says which parts he wrote
(`provenanceKey` in `src/utils/vault-draft.ts`).

1. **Check what the owner finished.** Read the drafts' `status`. Report
   `published` URLs and `blocked` reasons; fix a `blocked` draft only when the
   reason is mechanical (prettier, frontmatter), then leave it `draft` for him.
2. **Harvest ideas.** Read the second-brain notes added or changed in the last
   day under `HC/incidents`, `HC/knowledge` and `HC/runbooks`. Add an idea to
   `hiimchinh/blog-ideas` only when it fits an approved series and passes the
   Non-negotiables. Lessons from client work are `client-only`. Business,
   money, contract and customer notes are never ideas.
3. **Stop if the owner is behind.** When 2 or more drafts have
   `status: draft`, write nothing new. The report names them.
4. **Write one draft** from the highest-priority idea, following "Writing a
   post" steps 1–3 and 6–7 and "Quality gates" 0–4 (the reader check reads the
   draft with the callouts removed), choosing the format the mix is shortest
   of. Owner requirement: short, concise, exact, to the point. One task, at
   most 600 words and 30 lines of code the reader can use. Add `seoTitle` and
   `seoDescription` when needed ("Writing a post", step 4). Leave the opening
   and the opinion as `[!todo]` slots. Write it to `HC/blog-drafts/<slug>.md` with
   `status: draft`, commit only that path, and push. No pull request.
5. **Report** in Vietnamese, at most 80 words: the drafts that wait, each
   with its note path `HC/blog-drafts/<slug>.md` in its own fenced code
   block, the OWNER claims, and what was published.

Rules for daily drafts:

- The vault is private, but the post is public. Callouts and `DRAFT NOTES`
  are removed on publish; everything else in the note ships, so the body names
  no private note path, host name of the owner's servers, customer or company.
  Sources go in the idea's `sources` field in the private inbox.
- Write in English. A Vietnamese translation is not part of the daily job.
- Never invent a number, an output or an experience. When the notes do not
  have the real output, reproduce it in a throwaway container or drop the
  idea for that day.
- Weekly, on Sunday, also report: posts published in the last 7 days, open
  drafts, days each draft waited, and Search Console clicks and impressions
  when that access works.

## Non-negotiables

1. **Work shown here: Stringee, Cogover and HC Labs.** HC Labs is Chinh's own
   company; show Outbound Dept (owner, 31 December 2026), Colliedesk and the ERP it runs for a manufacturer (owner
   decision 3 December 2026, after leaving Stringee). The Hảo Đạt tea
   cooperative is the one customer named here (owner, 31 December 2026): use
   only facts and screens already on hclabs.co, never its money or staff
   figures. A post never names a customer, and because the site names this one,
   a post gives no internal figure of it either: `one-customer-one-erp` went
   back to draft for that reason (owner, 31 December 2026).
   Name no other customer or side product (Portside, …).
   Chinh still owes Stringee confidentiality: describe only what its products
   say publicly and his own role. No internal numbers, internal systems,
   customer projects or unreleased features. `tests/restricted-references.test.ts`
   enforces the names. The CV PDF the site hands out
   (`public/Chinh-Hoang-CV-AI-Backend.pdf`, `CV_PDF` in `src/data/home.ts`) is
   the owner-approved copy from `cv-linkedin/` in the job-search folder;
   replace it only with a newer copy of that file.
2. **No invented facts.** Achievements, numbers and project details come from the
   owner. Ask when unsure.
3. **Keep old URLs working.** Every moved URL gets a 301 in `public/_redirects`
   and a case in `tests/build-output.test.ts`.
4. **Agent-readable output stays:** `/llms.txt`, `/llms-full.txt`, and a raw
   Markdown copy of each post at `/posts/<slug>.md`.
5. Behaviour changes are test-first: unit tests in `tests/*.test.ts` for logic,
   `tests/build-output.test.ts` for what the built site must contain.

## Visitor numbers

Google Analytics (`G-GY7RZMGB8Y`) loads only on `hiimchinh.com` and only after
the visitor says yes in `ConsentBanner.astro`; the footer link "Cookies" reopens
the question. Previews and local builds never report. Code:
`src/scripts/analytics.ts`, rules: `src/utils/analytics.ts`. Key event:
`contact_click` with `cta_channel`. Because many visitors say no or ignore the
question, these numbers show trends, not totals. Search data: Search Console
`sc-domain:hiimchinh.com`. Both are connected to OpenSEO (seo.hclabs.co).

## Deploy

Push to `main` → GitHub Actions runs lint, tests, build, then `wrangler deploy`
(Worker `hiimchinh-com`) and a smoke test.

Every pull request from this repository gets a preview: CI builds with
`SITE_PREVIEW=true` (drafts shown, every page `noindex, nofollow`, checked by
`pnpm test:preview`), runs `wrangler versions upload --preview-alias pr-<number>`
and comments the link (`https://pr-<number>-hiimchinh-com.ch-nh.workers.dev`) on
the PR. Production is not touched. The link is public, so a draft must already be
safe to show. Secrets `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` are set on the repository. The token is narrow (Workers
Scripts only) and is also stored in Bitwarden as
"Cloudflare API token hiimchinh-site-deploy 2026-10-12". DNS for `hiimchinh.com`
is managed in the `hclabsco/infra` repository, not here.

Design decisions: [DESIGN.md](DESIGN.md).
