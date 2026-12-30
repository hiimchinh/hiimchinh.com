import assert from "node:assert/strict";
import test from "node:test";
import { groupByKind } from "../src/utils/site-tree.ts";

const post = (id: string, kind: "field-report" | "eval" | "incident" | "guide") => ({
  id,
  data: { kind },
});

test("posts are grouped by kind in the site's order, keeping their own order", () => {
  const groups = groupByKind([
    post("a", "guide"),
    post("b", "incident"),
    post("c", "field-report"),
    post("d", "guide"),
  ]);
  assert.deepEqual(
    groups.map(g => [g.kind, g.posts.map(p => p.id)]),
    [
      ["field-report", ["c"]],
      ["incident", ["b"]],
      ["guide", ["a", "d"]],
    ]
  );
});

test("a kind without posts gets no group, so the tree never shows a zero", () => {
  assert.deepEqual(groupByKind([]), []);
});
