/**
 * The site tree: every post under the kind of work it reports.
 *
 * Kept free of `astro:*` imports so it can be unit tested with `node --test`.
 */
export const POST_KINDS = [
  "field-report",
  "eval",
  "incident",
  "guide",
] as const;
export type PostKind = (typeof POST_KINDS)[number];

type Post = { data: { kind: PostKind } };

/** Groups in `POST_KINDS` order; a kind without posts is left out. */
export function groupByKind<T extends Post>(
  posts: T[]
): { kind: PostKind; posts: T[] }[] {
  return POST_KINDS.map(kind => ({
    kind,
    posts: posts.filter(post => post.data.kind === kind),
  })).filter(group => group.posts.length > 0);
}
