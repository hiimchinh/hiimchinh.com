import assert from "node:assert/strict";
import test from "node:test";
import { outLink } from "../src/utils/out-link.ts";

test("a link to a site of ours says which page and which spot sent the visitor", () => {
  assert.equal(
    outLink("https://outbounddept.com/#request", "/posts/a-post/", "pin"),
    "https://outbounddept.com/?utm_source=hiimchinh&utm_medium=referral&utm_campaign=posts-a-post&utm_content=pin#request"
  );
  assert.equal(
    outLink("https://hclabs.co/kiem-tra-website/", "/vi/", "hero"),
    "https://hclabs.co/kiem-tra-website/?utm_source=hiimchinh&utm_medium=referral&utm_campaign=vi&utm_content=hero"
  );
  assert.match(outLink("https://colliedesk.com", "/", "pin"), /utm_campaign=home&/);
  assert.match(outLink("https://colliedesk.com", "/404.html", "pin"), /utm_campaign=404&/);
});

test("other sites, mail and pages of this site stay as they are", () => {
  for (const href of [
    "https://github.com/hclabsco/laravel-model-sync",
    "https://zalo.me/486963102711723289",
    "mailto:chinh@hiimchinh.com",
    "/vi/directories/",
    "https://nothclabs.co/",
  ]) {
    assert.equal(outLink(href, "/", "pin"), href);
  }
});
