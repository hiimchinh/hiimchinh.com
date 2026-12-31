/**
 * Publishing standard for posts: every post names its reader, lists the
 * questions that reader brings, and passed an AI-reader check that answered
 * every question in full from the post's Markdown alone. The flow is in
 * AGENTS.md ("Writing a post"). Posts published before the standard existed
 * are exempt.
 */
export const STANDARD_SINCE = new Date("2026-10-14T00:00:00+07:00");
export const MIN_READER_QUESTIONS = 3;
/** Posts from this date also need every claim checked against its source. */
export const FACT_CHECK_SINCE = new Date("2026-10-28T00:00:00+07:00");
/** Owner requirement 27/10/2026: short and to the point. */
export const WORD_LIMIT_SINCE = FACT_CHECK_SINCE;
export const MAX_PROSE_WORDS = 600;
/**
 * Code a reader will not use hides the text, and a word limit alone moves the
 * length into code blocks. Longer code goes in public/code/<slug>/ with a link.
 */
export const MAX_CODE_LINES = 30;
export const MAX_BLOCK_LINES = 15;
/**
 * Owner requirement 09/11/2026: posts carry his point of view. From this date
 * a post states one position of his (`stance`), sourced in its claims ledger.
 */
export const STANCE_SINCE = new Date("2026-11-10T00:00:00+07:00");

export type PostStandardFields = {
  draft?: boolean;
  pubDatetime: Date;
  audience?: string;
  readerQuestions?: string[];
  readerCheck?: { date: Date; full: number; total: number };
  /** `owner`: claims only the owner can vouch for; see owner-approval.ts. */
  factCheck?: {
    date: Date;
    claims: number;
    verified: number;
    owner?: number;
  };
  /** The owner's position the post argues, said in its text as well. */
  stance?: string;
};

/** Human-readable reasons a post may not be published yet; empty when it may. */
export function postStandardViolations(post: PostStandardFields): string[] {
  if (post.draft || post.pubDatetime < STANDARD_SINCE) return [];

  const violations: string[] = [];
  const questions = post.readerQuestions ?? [];
  if (!post.audience?.trim()) violations.push("audience is missing");
  if (questions.length < MIN_READER_QUESTIONS) {
    violations.push(
      `readerQuestions needs at least ${MIN_READER_QUESTIONS} questions`
    );
  }

  const check = post.readerCheck;
  if (!check) {
    violations.push("readerCheck is missing");
  } else if (check.full < check.total) {
    violations.push(
      `readerCheck answered ${check.full}/${check.total} questions in full; every question must be`
    );
  } else if (check.total !== questions.length) {
    violations.push(
      `readerCheck covers ${check.total} questions but the post lists ${questions.length}`
    );
  }
  if (post.pubDatetime >= FACT_CHECK_SINCE) {
    violations.push(...factCheckViolations(post.factCheck));
  }
  if (post.pubDatetime >= STANCE_SINCE && !post.stance?.trim()) {
    violations.push("stance is missing");
  }
  return violations;
}

function factCheckViolations(check: PostStandardFields["factCheck"]): string[] {
  if (!check) return ["factCheck is missing"];
  if (check.claims < 1) return ["factCheck lists no claims"];
  const owner = check.owner ?? 0;
  if (check.verified + owner < check.claims) {
    const by = owner ? ` and the owner ${owner}` : "";
    return [
      `factCheck verified ${check.verified}${by}/${check.claims} claims; every claim must be`,
    ];
  }
  return [];
}

/** The prose of a post: no frontmatter, HTML comments or fenced code. */
export function stripNonProse(text: string): string {
  return text
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^ {0,3}(`{3,}|~{3,})[\s\S]*?^ {0,3}\1[^\S\r\n]*$/gm, "");
}

/** Words a reader reads: no frontmatter, HTML comments or fenced code. */
export function proseWordCount(text: string): number {
  return stripNonProse(text)
    .split(/\s+/)
    .filter(word => /[\p{L}\p{N}]/u.test(word)).length;
}

/** Lines inside each fenced code block, in order. */
export function codeBlockLines(text: string): number[] {
  const body = text
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const fences =
    body.match(/^ {0,3}(`{3,}|~{3,})[\s\S]*?^ {0,3}\1[^\S\r\n]*$/gm) ?? [];
  return fences.map(block => block.split(/\r?\n/).length - 2);
}

/** Whether the stance sentence appears in the prose, outside comments and code. */
export function stanceInProse(text: string, stance: string): boolean {
  const squash = (t: string) => t.replace(/\s+/g, " ").trim();
  return squash(stripNonProse(text)).includes(squash(stance));
}

/** Notes for the author that must be removed before publishing. */
export function hasDraftNotes(text: string): boolean {
  return /DRAFT NOTES/.test(text);
}
