const MAX = 160;
const MIN = 70;

/** A page's own text as its description: whole sentences that fit, else cut at a word. */
export function metaText(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= MAX) return flat;
  const end = flat.slice(0, MAX + 1).lastIndexOf(". ");
  if (end + 1 >= MIN) return flat.slice(0, end + 1);
  return `${flat.slice(0, MAX - 1).replace(/\s+\S*$/, "")}…`;
}
