# Design

## Purpose

1. A visitor from X learns in five seconds who Chinh is, what he builds, and what to read.
2. Long posts are comfortable to read on a phone and a desktop.
3. Writing a post or updating a project needs no layout work.

## Direction

Text-first personal site, in the spirit of world.hey.com/dhh and sive.rs, with a
small portfolio section. Base theme: AstroPaper. Borrowed: its reading column,
dark mode, search and accessible defaults. Changed: typography, home page
(hero, projects, recent posts), navigation (Posts, Projects, About, language).

## Tokens

- Text: IBM Plex Sans (400–700, Latin + Vietnamese subsets). Code and OG
  images: Google Sans Code. Be Vietnam Pro is banned.
- Frame: a white sheet with a hairline border on a warm grey stage, the site
  tree on the left and a narrow column on the right: the pinned cards, on a post
  below its contents (owner, 31 December 2026). A phone shows them after the post.
- Lists are hairline rows under a small mono label (`.sec`); buttons are dashed
  mono (`.btn`). Headings stay ink; the terracotta accent marks one line per
  view, the heatmap and hover.
- Colours: `src/styles/theme.css`. Light and dark values must both pass WCAG AA
  for body text and links.
- Reading width: AstroPaper's `max-w-app`.

## Rules

- Dark mode follows the system on the first visit; the reader's choice is stored.
- One accent colour for links and headings. No decorative imagery.
- Every page works with keyboard only and shows a visible focus ring.
- Each language speaks to one reader (owner, 31 December 2026). English: a B2B
  seller abroad, sent to Outbound Dept first and Colliedesk second. Vietnamese: the
  owner of a company that runs on Excel and Zalo, sent to Zalo, with Hảo Đạt as the
  proof. Jobs stay as the second pinned card in both.
- Home page order: hero, featured projects, pinned cards (narrow screens),
  findings, site tree (narrow screens), projects, contributions.
- Write for the visitor, not to prove the work: no command to run, no log, no
  count that repeats another. A number links to a page anyone can open.
- Site tree (`SiteTree.astro`): projects, directories, posts, each with a count. It
  links only to pages of this site; the way out is the button on the item's page.
  The arrow folds a group, its name opens the list. Only the first group and the
  one being read are open. A column from 1024px, a block on the home page below.
- A list row (`ItemRow.astro`) is one line: state, logo, name, what it is, where it
  lives. An item page (`ItemPage.astro`): logo, one line, the button out, facts,
  text, neighbours, the rest of the list.
- Findings: one number, what happened, and the post behind it. No activity feed:
  the owner found that a log without content tells a reader nothing.
