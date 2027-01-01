import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker/index.ts";
import { languageCookie } from "../src/utils/language.ts";

// Pages the site has in this test; any other address is a 404.
const PAGES = ["/", "/about/", "/posts/a/", "/vi/", "/vi/about/", "/only-en/"];
const ASSETS = {
  fetch: async (request: Request) => {
    const { pathname } = new URL(request.url);
    return new Response(pathname, {
      status: PAGES.includes(pathname) ? 200 : 404,
    });
  },
};

type Visit = {
  country?: string;
  cookie?: string;
  from?: string;
  accept?: string;
  method?: string;
};

function visit(
  path: string,
  {
    country,
    cookie,
    from = "none",
    accept = "text/html,*/*",
    method = "GET",
  }: Visit
) {
  const headers = new Headers({ accept, "sec-fetch-site": from });
  if (cookie) headers.set("cookie", cookie);
  const request = new Request(`https://hiimchinh.com${path}`, {
    method,
    headers,
  });
  Object.defineProperty(request, "cf", { value: { country } });
  return worker.fetch(request, { ASSETS });
}

const target = async (path: string, options: Visit) => {
  const response = await visit(path, options);
  return response.status === 302 ? response.headers.get("location") : null;
};

test("a first visit from Vietnam opens the Vietnamese page", async () => {
  assert.equal(
    await target("/", { country: "VN" }),
    "https://hiimchinh.com/vi/"
  );
  assert.equal(
    await target("/about", { country: "VN", from: "cross-site" }),
    "https://hiimchinh.com/vi/about/"
  );
});

test("the redirect keeps the campaign tags and is never cached", async () => {
  const response = await visit("/about/?utm_source=voz", { country: "VN" });
  assert.equal(
    response.headers.get("location"),
    "https://hiimchinh.com/vi/about/?utm_source=voz"
  );
  assert.equal(response.headers.get("cache-control"), "private, no-store");
});

test("a visit from elsewhere, or from an unknown place, stays in English", async () => {
  assert.equal(await target("/", { country: "US" }), null);
  assert.equal(await target("/", {}), null);
});

test("the language a visitor chose wins over the country", async () => {
  assert.equal(
    await target("/", { country: "VN", cookie: "a=1; lang=en" }),
    null
  );
  assert.equal(
    await target("/", { country: "US", cookie: "lang=vi" }),
    "https://hiimchinh.com/vi/"
  );
  assert.equal(
    await target("/", { country: "VN", cookie: "lang=fr" }),
    "https://hiimchinh.com/vi/"
  );
});

test("a link followed inside the site is never redirected", async () => {
  assert.equal(await target("/", { country: "VN", from: "same-origin" }), null);
});

test("a Vietnamese address is served as it is", async () => {
  assert.equal(
    await target("/vi/", { country: "US", cookie: "lang=en" }),
    null
  );
});

test("a page with no Vietnamese address is served in English", async () => {
  const response = await visit("/only-en/", { country: "VN" });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "/only-en/");
});

test("files, tools and form posts are never redirected", async () => {
  assert.equal(await target("/llms.txt", { country: "VN" }), null);
  assert.equal(await target("/", { country: "VN", accept: "*/*" }), null);
  assert.equal(await target("/", { country: "VN", method: "POST" }), null);
});

test("the choice is kept for a year on the whole site", () => {
  assert.equal(
    languageCookie("en"),
    "lang=en; Path=/; Max-Age=31536000; SameSite=Lax; Secure"
  );
});
