import assert from "node:assert/strict";
import test from "node:test";
import {
  analyticsAllowed,
  contactChannel,
  gaCookieNames,
  parseConsent,
} from "../src/utils/analytics.ts";

test("only an explicit yes or no counts as a choice", () => {
  assert.equal(parseConsent("granted"), "granted");
  assert.equal(parseConsent("denied"), "denied");
  assert.equal(parseConsent("true"), null);
  assert.equal(parseConsent(null), null);
});

test("Google Analytics runs only on the live site and only after a yes", () => {
  assert.equal(analyticsAllowed("hiimchinh.com", "granted"), true);
  assert.equal(analyticsAllowed("hiimchinh.com", "denied"), false);
  assert.equal(analyticsAllowed("hiimchinh.com", null), false);
  assert.equal(
    analyticsAllowed("pr-70-hiimchinh-com.ch-nh.workers.dev", "granted"),
    false
  );
  assert.equal(analyticsAllowed("localhost", "granted"), false);
});

test("a link that starts a conversation has a channel, any other link has none", () => {
  assert.equal(contactChannel("mailto:chinh@hiimchinh.com"), "email");
  assert.equal(contactChannel("tel:+84900000000"), "phone");
  assert.equal(contactChannel("https://zalo.me/123"), "zalo");
  assert.equal(contactChannel("https://cal.com/someone/30min"), "booking");
  assert.equal(
    contactChannel("https://outbounddept.com/?utm_source=hiimchinh#request"),
    "outbound_dept"
  );
  assert.equal(contactChannel("https://colliedesk.com/"), "colliedesk");
  // The "share this post by mail" link has no recipient.
  assert.equal(contactChannel("mailto:?subject=See%20this%20post&body="), null);
  assert.equal(contactChannel("https://notzalo.me/123"), null);
  assert.equal(contactChannel("/posts/"), null);
});

test("saying no removes the Google Analytics cookies and nothing else", () => {
  assert.deepEqual(
    gaCookieNames("_ga=GA1.1.1; theme=dark; _ga_GY7RZMGB8Y=GS1; _gab=x"),
    ["_ga", "_ga_GY7RZMGB8Y"]
  );
});
