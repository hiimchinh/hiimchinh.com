import type { transformerNotationHighlight } from "@shikijs/transformers";

// `shiki` itself is not a direct dependency, so its type comes from here.
type ShikiTransformer = ReturnType<typeof transformerNotationHighlight>;

/** A longer line in a `text` block is prose, such as a prompt, not output. */
const PROSE_LINE = 120;

/**
 * Marks a `text` block that holds prose, so CSS wraps it and the reader sees
 * all of it. Code and command output keep their lines and scroll sideways.
 */
export const transformerWrapProse = (): ShikiTransformer => ({
  name: "wrap-prose",
  pre(node) {
    if (this.options.lang !== "text") return;
    if (this.source.split("\n").some(line => line.length > PROSE_LINE)) {
      this.addClassToHast(node, "wrap-lines");
    }
  },
});
