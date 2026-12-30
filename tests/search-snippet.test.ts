import assert from "node:assert/strict";
import test from "node:test";
import { searchTitle } from "../src/utils/search-snippet.ts";

test("the site name follows a title only while both fit in 60 characters", () => {
  assert.equal(searchTitle("CV", "Chinh Hoang"), "CV | Chinh Hoang");
  // 46 characters + " | Chinh Hoang" is exactly 60.
  assert.equal(searchTitle("a".repeat(46), "Chinh Hoang").length, 60);
  assert.equal(searchTitle("a".repeat(47), "Chinh Hoang"), "a".repeat(47));
});
