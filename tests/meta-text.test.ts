import assert from "node:assert/strict";
import test from "node:test";

import { metaText } from "../src/utils/meta-text.ts";

test("a description keeps the whole sentences that fit a search result", () => {
  const first = "HC Labs builds one system for orders, stock, delivery and payments in one place.";
  const second = "One person stays in charge from the first call until the software has run for a year.";
  assert.equal(metaText(`${first} ${second}`), first);
  assert.equal(metaText(first), first);
});

test("a first sentence that is too short or too long is cut at a word", () => {
  const long = "word ".repeat(50).trim();
  const cut = metaText(long);
  assert.ok(cut.length <= 160 && cut.length >= 70);
  assert.match(cut, /word…$/);
  assert.match(metaText(`Short one. ${long}`), /^Short one\. word .*word…$/);
});
