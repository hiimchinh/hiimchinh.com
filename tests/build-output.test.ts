import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

// Contract of the built site, checked after `pnpm build`.
const OUT = new URL("../dist/", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, OUT), "utf8");
const exists = (path: string) => existsSync(new URL(path, OUT));

const OLD_POST = "/2021/05/translate_file_permissions_linux/";
const NEW_POST = "/posts/translate-file-permissions-linux/";

test("the 2021 post is published at its new URL", () => {
  assert.ok(exists("posts/translate-file-permissions-linux/index.html"));
});

test("every URL of the Hugo site redirects permanently to its new home", () => {
  const rules = read("_redirects")
    .split("\n")
    .map(line => line.trim().split(/\s+/))
    .filter(parts => parts.length === 3);
  const target = (from: string) => rules.find(([source]) => source === from);
  assert.deepEqual(target(OLD_POST), [OLD_POST, NEW_POST, "301"]);
  assert.deepEqual(target("/post/"), ["/post/", "/posts/", "301"]);
  assert.deepEqual(target("/index.xml"), ["/index.xml", "/rss.xml", "301"]);
  assert.deepEqual(target("/contact/"), ["/contact/", "/about/#contact", "301"]);
});

test("the Vietnamese about page renders the Vietnamese copy", () => {
  assert.match(read("vi/about/index.html"), /Chào bạn, mình là Chính/);
});

test("an untranslated post under /vi/ says so and defers to the English URL", () => {
  const html = read("vi/posts/translate-file-permissions-linux/index.html");
  assert.match(html, /Bài này hiện chỉ có bản tiếng Anh\./);
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/hiimchinh\.com\/posts\/translate-file-permissions-linux\/?"/
  );
});

test("pages declare both languages with hreflang", () => {
  const html = read("index.html");
  assert.match(html, /<link rel="alternate" hreflang="en" href="https:\/\/hiimchinh\.com\/"/);
  assert.match(html, /<link rel="alternate" hreflang="vi" href="https:\/\/hiimchinh\.com\/vi\/"/);
  assert.match(html, /<link rel="alternate" hreflang="x-default" href="https:\/\/hiimchinh\.com\/"/);
});

test("each post has a raw Markdown copy for agents", () => {
  const md = read("posts/translate-file-permissions-linux.md");
  assert.match(md, /^# File Permissions in Linux\/Unix: How to translate them\?/);
  assert.match(md, /- 4: read/);
});

test("llms.txt indexes the site for agents", () => {
  const txt = read("llms.txt");
  assert.match(txt, /^# Chinh Hoang\n/);
  assert.match(
    txt,
    /\[File Permissions in Linux\/Unix: How to translate them\?\]\(https:\/\/hiimchinh\.com\/posts\/translate-file-permissions-linux\.md\)/
  );
  assert.match(txt, /## Projects/);
  assert.match(read("llms-full.txt"), /- 4: read/);
});

test("the home page describes the author as a Person in JSON-LD", () => {
  assert.match(read("index.html"), /"@type":"Person","name":"Chinh Hoang"/);
});

test("each post offers copy-for-LLM and open-in-chat actions", () => {
  const html = read("posts/translate-file-permissions-linux/index.html");
  assert.match(html, /data-copy-markdown="\/posts\/translate-file-permissions-linux\.md"/);
  assert.match(html, /href="https:\/\/chatgpt\.com\/\?q=Read%20https%3A%2F%2Fhiimchinh\.com%2Fposts%2Ftranslate-file-permissions-linux\.md/);
  assert.match(html, /href="https:\/\/claude\.ai\/new\?q=Read%20https%3A%2F%2Fhiimchinh\.com/);
});

const SITE = "https://hiimchinh.com";
const canonicalOf = (html: string) =>
  html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
const hreflangsOf = (html: string) =>
  [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map(
    ([, lang, href]) => [lang, href]
  );
const descriptionOf = (html: string) =>
  html.match(/<meta name="description" content="([^"]*)"/)?.[1];
const robotsOf = (html: string) =>
  html.match(/<meta name="robots" content="([^"]*)"/)?.[1];
const sitemapUrls = () =>
  [...read("sitemap-0.xml").matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]);

test("Vietnamese pages with Vietnamese content are their own canonical", () => {
  for (const path of ["/vi/", "/vi/about/", "/vi/posts/", "/vi/tags/", "/vi/archives/", "/vi/projects/"]) {
    const html = read(`${path.slice(1)}index.html`);
    assert.equal(canonicalOf(html), `${SITE}${path}`, path);
    assert.equal(robotsOf(html), undefined, path);
  }
});

test("the Vietnamese about page pairs with the English one through hreflang", () => {
  assert.deepEqual(hreflangsOf(read("vi/about/index.html")), [
    ["en", `${SITE}/about/`],
    ["vi", `${SITE}/vi/about/`],
    ["x-default", `${SITE}/about/`],
  ]);
});

test("a post without a translation declares no Vietnamese alternate", () => {
  const vi = read("vi/posts/translate-file-permissions-linux/index.html");
  assert.equal(canonicalOf(vi), `${SITE}${NEW_POST}`);
  assert.deepEqual(hreflangsOf(vi), []);
  const en = read("posts/translate-file-permissions-linux/index.html");
  assert.equal(canonicalOf(en), `${SITE}${NEW_POST}`);
  assert.ok(!hreflangsOf(en).some(([lang]) => lang === "vi"));
});

test("the sitemap lists only indexable, self-canonical pages", () => {
  const urls = sitemapUrls();
  for (const url of [`${SITE}/`, `${SITE}/vi/`, `${SITE}/about/`, `${SITE}/vi/about/`, `${SITE}${NEW_POST}`]) {
    assert.ok(urls.includes(url), `missing ${url}`);
  }
  for (const url of [
    `${SITE}/vi/404/`,
    `${SITE}/search/`,
    `${SITE}/vi/search/`,
    `${SITE}/vi${NEW_POST}`,
    `${SITE}/tags/linux/`,
  ]) {
    assert.ok(!urls.includes(url), `unexpected ${url}`);
  }
});

test("search and 404 pages are noindex", () => {
  for (const path of ["search/index.html", "vi/search/index.html", "404.html", "vi/404/index.html"]) {
    assert.match(robotsOf(read(path)) ?? "", /noindex/, path);
  }
});

test("a tag page with a single post is noindex, follow", () => {
  assert.equal(robotsOf(read("tags/linux/index.html")), "noindex, follow");
  assert.equal(robotsOf(read("vi/tags/linux/index.html")), "noindex, follow");
});

test("listing pages have distinct meta descriptions in both languages", () => {
  const listings = ["", "posts/", "tags/", "tags/linux/", "archives/", "projects/", "search/"];
  const paths = [...listings, ...listings.map(p => `vi/${p}`)];
  const descriptions = paths.map(p => descriptionOf(read(`${p}index.html`)));
  descriptions.forEach((d, i) => assert.ok(d, `no description on /${paths[i]}`));
  assert.equal(new Set(descriptions).size, paths.length, descriptions.join("\n"));
});

test("RSS autodiscovery points at the feed that exists", () => {
  for (const path of ["index.html", "vi/index.html", "vi/about/index.html"]) {
    const href = read(path).match(/<link rel="alternate" type="application\/rss\+xml"[^>]*href="([^"]*)"/)?.[1];
    assert.equal(href, `${SITE}/rss.xml`, path);
  }
  assert.ok(exists("rss.xml"));
});

test("Vietnamese project cards are written in Vietnamese", () => {
  const html = read("vi/projects/index.html");
  assert.match(html, /2019 – 11\/2026/);
  assert.doesNotMatch(html, /A low-code platform|2024 – Nov 2026/);
});

test("social link labels follow the page language", () => {
  const vi = read("vi/index.html");
  assert.match(vi, /Chinh Hoang trên X/);
  assert.match(vi, /Gửi email cho Chinh Hoang/);
  assert.doesNotMatch(vi, /Chinh Hoang on X|Send an email to/);
  assert.match(read("index.html"), /Chinh Hoang on X/);
});

test("the Vietnamese copy says where Chinh worked, not that he builds the products", () => {
  assert.match(descriptionOf(read("vi/index.html")) ?? "", /từng làm việc tại Stringee và Cogover/);
  assert.match(descriptionOf(read("vi/about/index.html")) ?? "", /từng làm việc tại Stringee và Cogover/);
});

test("the site no longer says Chinh works at Stringee or Cogover now", () => {
  for (const path of ["index.html", "about/index.html", "projects/index.html"]) {
    const html = read(path);
    assert.doesNotMatch(html, /working on Stringee|have worked at Stringee|since 2019|– now|"worksFor"/, path);
  }
  assert.match(read("projects/index.html"), /2019 – Nov 2026/);
});

test("a post with two or more sections lists them in the contents", () => {
  const html = read("posts/translate-file-permissions-linux/index.html");
  assert.match(html, /data-toc-link="the-four-numbers"/);
  assert.match(html, /data-toc-link="adding-them-up"/);
});

test("a fact-checked post says my agent drafted it and I approved it", () => {
  const html = read("posts/git-freshness-hook-silent-on-new-host/index.html");
  assert.match(
    html,
    /My agent drafted this post from my logs and notes\. Every claim was checked against its source, and I approved it\./
  );
});

test("a post I wrote before the agent flow carries no drafting note", () => {
  const html = read("posts/translate-file-permissions-linux/index.html");
  assert.doesNotMatch(html, /My agent drafted this post/);
});

test("the CV button and the CV page hand out the CV as a PDF that ships with the site", () => {
  const pdf = "Chinh-Hoang-CV-AI-Backend.pdf";
  assert.ok(exists(pdf), `dist/${pdf} is missing`);
  assert.equal(readFileSync(new URL(pdf, OUT)).subarray(0, 5).toString(), "%PDF-");
  for (const path of ["index.html", "vi/index.html", "cv/index.html", "vi/cv/index.html"]) {
    assert.match(read(path), new RegExp(`href="/${pdf}"`), path);
  }
});

test("my own work at HC Labs is shown next to Stringee and Cogover, on the home page too", () => {
  for (const path of ["index.html", "projects/index.html", "vi/index.html", "vi/projects/index.html"]) {
    const html = read(path);
    for (const name of ["Colliedesk", "ERP", "Stringee", "Cogover"]) {
      assert.match(html, new RegExp(name), `${path} lacks ${name}`);
    }
  }
  assert.match(read("projects/index.html"), /github\.com\/colliedesk\/colliedesk|colliedesk\.com/);
});

test("the site's contact email is chinh@hiimchinh.com everywhere", () => {
  for (const path of ["index.html", "cv/index.html", "about/index.html", "vi/about/index.html"]) {
    const html = read(path);
    assert.match(html, /mailto:chinh@hiimchinh\.com/, path);
    assert.doesNotMatch(html, /mailto:chinh@hclabs\.co|chinhhoang1196@gmail\.com/, path);
  }
});

const jsonLdOf = (html: string) =>
  [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].map(m => JSON.parse(m[1]));

test("every project has its own page in both languages, listed in the sitemap", () => {
  for (const slug of ["outbound-dept", "colliedesk", "hao-dat-erp", "cogover", "stringee"]) {
    for (const prefix of ["", "vi/"]) {
      const path = `${prefix}projects/${slug}/`;
      assert.equal(canonicalOf(read(`${path}index.html`)), `${SITE}/${path}`);
      assert.ok(sitemapUrls().includes(`${SITE}/${path}`), path);
    }
  }
});

const featureOf = (path: string) =>
  [...read(path).matchAll(/<section[^>]*data-featured[\s\S]*?<\/section>/g)].map(m => m[0]);

test("the Vietnamese home page features the Hảo Đạt ERP with a screen marked as simulated", () => {
  const features = featureOf("vi/index.html");
  assert.equal(features.length, 1);
  assert.match(features[0], /Hảo Đạt/);
  assert.match(features[0], /<img[^>]+alt="[^"]+"/);
  assert.match(features[0], /Số liệu giả lập/);
  assert.match(features[0], /projects\/hao-dat-erp/);
  assert.ok(exists("projects/hao-dat-erp.webp"));
});

const OUTBOUND = /href="https:\/\/outbounddept\.com\/\?utm_source=hiimchinh&(?:amp;|#38;)?utm_medium=referral&(?:amp;|#38;)?utm_campaign=home&(?:amp;|#38;)?utm_content=[a-z]+#request"/;
const DESK = /href="https:\/\/colliedesk\.com\/\?utm_source=hiimchinh&(?:amp;|#38;)?utm_medium=referral&(?:amp;|#38;)?utm_campaign=home&(?:amp;|#38;)?utm_content=[a-z]+"/;

test("the English first screen sends a B2B seller to Outbound Dept, then to Colliedesk", () => {
  const hero = read("index.html").match(/<section[^>]*id="hero"[\s\S]*?<\/section>/)![0];
  assert.match(hero, /B2B/);
  assert.match(hero, OUTBOUND);
  assert.match(hero, DESK);
  assert.ok(hero.indexOf("outbounddept.com/") < hero.indexOf("colliedesk.com/"));
  assert.doesNotMatch(hero, /spreadsheet|Hảo Đạt|zalo/i);
  assert.doesNotMatch(descriptionOf(read("index.html")) ?? "", /spreadsheet/);
});

test("the English home page features Outbound Dept first and Colliedesk second, each with its way out", () => {
  const features = featureOf("index.html");
  assert.equal(features.length, 2);
  assert.match(features[0], /Outbound Dept/);
  assert.match(features[0], OUTBOUND);
  assert.doesNotMatch(features[0], /Simulated data/);
  assert.match(features[1], /Colliedesk/);
  assert.match(features[1], DESK);
  assert.match(features[1], /Simulated data/);
  for (const image of ["outbound-dept.webp", "colliedesk-inbox.webp"]) assert.ok(exists(`projects/${image}`), image);
});

/** utm_campaign of a page: its path, as src/utils/out-link.ts writes it. */
const campaignOf = (path: string) =>
  path.replace(/(\/?index)?\.html$/, "").replaceAll("/", "-") || "home";
const built = () =>
  sitemapUrls().map(url => `${new URL(url).pathname.slice(1)}index.html`).concat("404.html", "search/index.html");
const hrefsOf = (html: string) =>
  [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1].replace(/&(?:amp|#38|#x26);/g, "&"));

test("every link to a site of ours carries its source, page and spot", () => {
  const bare = built().flatMap(path =>
    hrefsOf(read(path))
      .filter(href => /^https:\/\/(www\.)?(outbounddept\.com|colliedesk\.com|hclabs\.co)(\/|$|\?|#)/.test(href))
      // A link written in a post's own text names its campaign itself.
      .filter(href => !(path.startsWith("posts/") && /utm_source=hiimchinh&utm_medium=referral&utm_campaign=[a-z0-9-]+(#|$)/.test(href)))
      .filter(href => !new RegExp(`utm_source=hiimchinh&utm_medium=referral&utm_campaign=${campaignOf(path)}&utm_content=[a-z]+(#|$)`).test(href))
      .map(href => `${path}: ${href}`)
  );
  assert.deepEqual(bare, []);
});

test("every post keeps the pinned cards: beside it on a wide screen, below it on a phone", () => {
  const posts = sitemapUrls().filter(url => /\/posts\/./.test(url));
  assert.ok(posts.length >= 10);
  for (const url of posts) {
    const slug = new URL(url).pathname.replace(/^\/|\/$/g, "");
    const html = read(`${slug}/index.html`);
    const rail = html.match(/<aside aria-label="Pinned"[\s\S]*?<\/aside>/)?.[0] ?? "";
    // The right column comes later in the page, so stop where the sheet ends.
    const below = html.slice(html.indexOf("</article>"), html.indexOf("</main>"));
    for (const block of [rail, below]) {
      const sent = hrefsOf(block).filter(href => href.includes("utm_content=pin"));
      assert.ok(sent.some(href => href.startsWith("https://outbounddept.com/")), slug);
      assert.ok(sent.some(href => href.startsWith("https://colliedesk.com/")), slug);
      for (const href of sent) assert.ok(href.includes(`utm_campaign=${slug.replaceAll("/", "-")}&`), href);
    }
  }
});

test("the pinned cards lead to the same two places in English and to Zalo in Vietnamese", () => {
  const pins = (path: string) => read(path).match(/<aside aria-label="(?:Pinned|Ghim)"[\s\S]*?<\/aside>/)![0];
  assert.match(pins("index.html"), OUTBOUND);
  assert.match(pins("index.html"), DESK);
  assert.match(pins("vi/index.html"), /zalo\.me/);
  assert.doesNotMatch(pins("vi/index.html"), /outbounddept/);
});

test("the tree marks the open page", () => {
  for (const path of ["projects/hao-dat-erp/index.html", "vi/projects/hao-dat-erp/index.html", "vi/faq/index.html", "vi/directories/custom-software/index.html"]) {
    const tree = read(path).match(/<aside[^>]*id="site-tree"[\s\S]*?<\/aside>/)![0];
    assert.equal([...tree.matchAll(/aria-current="page"/g)].length, 1, path);
  }
});

test("the first screen speaks to a company that runs on Excel and Zalo, with Hảo Đạt as the proof", () => {
  const hero = read("vi/index.html").match(/<section[^>]*id="hero"[\s\S]*?<\/section>/)![0];
  assert.match(hero, /Excel với Zalo/);
  assert.match(hero, /Hảo Đạt/);
  assert.match(hero, /href="https:\/\/zalo\.me\/486963102711723289"/);
  const main = read("vi/index.html").match(/<main[\s\S]*<\/main>/)![0];
  assert.ok(main.indexOf("data-featured") < main.indexOf('id="findings"'));
});

test("pinned: one card for projects, one for jobs, each with an icon", () => {
  for (const path of ["index.html", "vi/index.html", "vi/projects/hao-dat-erp/index.html"]) {
    const pins = read(path).match(/<aside aria-label="(?:Pinned|Ghim)"[\s\S]*?<\/aside>/)![0];
    const cards = [...pins.matchAll(/<section[\s\S]*?<\/section>/g)].map(m => m[0]);
    assert.equal(cards.length, 3, path);
    for (const card of cards) assert.match(card, /<svg/, path);
    assert.match(cards[1], /Chinh-Hoang-CV-AI-Backend\.pdf/, path);
  }
});

test("no post names a customer", () => {
  for (const url of sitemapUrls().filter(url => /\/posts\/./.test(url))) {
    const post = read(`${new URL(url).pathname.slice(1)}index.html`).match(/<main[\s\S]*<\/main>/)![0];
    assert.doesNotMatch(post, /Hảo Đạt|hao-dat/, url);
  }
});

test("the post with a customer's internal figures is off the site, and its address leads to the posts", () => {
  const slug = "one-customer-one-erp";
  assert.ok(!exists(`posts/${slug}/index.html`) && !exists(`vi/posts/${slug}/index.html`) && !exists(`posts/${slug}.md`));
  for (const path of ["index.html", "vi/index.html", "posts/index.html", "rss.xml", "llms.txt", "llms-full.txt", "sitemap-0.xml"]) {
    assert.doesNotMatch(read(path), new RegExp(slug), path);
  }
  assert.match(read("_redirects"), new RegExp(`^/posts/${slug}/ /posts/ 302$`, "m"));
});

test("every page carries the site tree with a count that matches its entries", () => {
  for (const path of ["index.html", "vi/index.html", "about/index.html", "posts/claude-code-prompt-cache-ttl-cost/index.html"]) {
    const tree = read(path).match(/<aside[^>]*id="site-tree"[\s\S]*?<\/aside>/)?.[0] ?? "";
    const groups = [...tree.matchAll(/<details[\s\S]*?<\/details>/g)].map(m => m[0]);
    assert.equal(groups.length, 3, path);
    for (const group of groups) {
      const count = Number(group.match(/data-count="(\d+)"/)?.[1]);
      assert.equal(count, [...group.matchAll(/<li/g)].length, path);
    }
  }
});

test("the FAQ answers who Chinh is, as text and as FAQPage data", () => {
  const html = read("faq/index.html");
  const faq = jsonLdOf(html).find(d => d["@type"] === "FAQPage");
  assert.equal(faq.mainEntity[0].name, "Who is Chinh Hoang?");
  assert.match(html, /<h2[^>]*>\s*Who is Chinh Hoang\?/);
  assert.match(read("vi/faq/index.html"), /Hoàng Minh Chính là ai\?/);
  assert.match(read("llms.txt"), /https:\/\/hiimchinh\.com\/faq\//);
});

test("each finding on the home page opens a post that contains its number", () => {
  for (const path of ["index.html", "vi/index.html"]) {
    const block = read(path).match(/<section[^>]*id="findings"[\s\S]*?<\/section>/)?.[0] ?? "";
    const rows = [...block.matchAll(/<li[\s\S]*?href="\/(?:vi\/)?posts\/([^"/]+)\/?"[\s\S]*?data-value="([^"]+)"/g)];
    assert.equal(rows.length, 4, path);
    for (const [, slug, value] of rows) {
      assert.ok(read(`posts/${slug}.md`).includes(value), `${slug} lacks ${value}`);
    }
  }
});

test("the home page shows my photo and names it in the Person data", () => {
  assert.ok(exists("chinh-hoang.jpg"));
  for (const path of ["index.html", "vi/index.html"]) {
    const hero = read(path).match(/<section[^>]*id="hero"[\s\S]*?<\/section>/)![0];
    assert.match(hero, /<img[^>]+src="\/chinh-hoang\.jpg"[^>]+alt="[^"]+"/, path);
  }
  const person = jsonLdOf(read("index.html")).find(d => d["@type"] === "Person");
  assert.equal(person.image, `${SITE}/chinh-hoang.jpg`);
});

test("the home page proves the work with a link a visitor can open, not with commands", () => {
  for (const path of ["index.html", "vi/index.html"]) {
    const main = read(path).match(/<main[\s\S]*<\/main>/)![0];
    assert.doesNotMatch(main, /gh api|id="receipts"/, path);
    const heatmap = main.match(/<section[^>]*id="heatmap"[\s\S]*?<\/section>/)![0];
    assert.match(heatmap, /href="https:\/\/github\.com\/search\?q=author%3Ahiimchinh[^"]*type=pullrequests"/, path);
  }
});

const OWN = {
  "custom-software": "https://hclabs.co/",
  "website-check": "https://hclabs.co/kiem-tra-website/",
  "helpdesk-export": "https://colliedesk.com/migrate",
  "laravel-model-sync": "https://github.com/hclabsco/laravel-model-sync",
};
const linkTo = (html: string, url: string) =>
  [...html.matchAll(/<a\s[^>]*>/g)].map(m => m[0]).find(a => a.includes(`href="${url}"`) || a.includes(`href="${url}?utm_source=`));

test("each tool of ours has its own page with one plain link out to it", () => {
  for (const prefix of ["", "vi/"]) {
    for (const [slug, url] of Object.entries(OWN)) {
      const html = read(`${prefix}directories/${slug}/index.html`);
      const main = html.match(/<main[\s\S]*<\/main>/)![0];
      const link = linkTo(main, url);
      assert.ok(link, `${prefix}${slug}`);
      assert.doesNotMatch(link, /nofollow/, slug);
      assert.ok(sitemapUrls().includes(`${SITE}/${prefix}directories/${slug}/`), slug);
    }
  }
  assert.doesNotMatch(read("vi/directories/index.html"), /goixenang/);
  // These belong to hclabs.co (owner, 31 December 2026).
  for (const slug of ["ocop-score", "thue-ho", "business-software-vietnam"]) {
    assert.ok(!exists(`directories/${slug}/index.html`) && !exists(`vi/directories/${slug}/index.html`), slug);
  }
});

test("the tree opens pages of this site; a group's name opens its list", () => {
  for (const prefix of ["", "vi/"]) {
    const tree = read(`${prefix}index.html`).match(/<aside[^>]*id="site-tree"[\s\S]*?<\/aside>/)![0];
    const nav = tree.match(/<nav[\s\S]*?<\/nav>/)![0];
    const hrefs = [...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    assert.ok(hrefs.length > 20);
    for (const href of hrefs) {
      assert.match(href, /^\//, href);
      assert.ok(exists(`${href.replace(/^\/|\/$/g, "")}/index.html`), href);
    }
    for (const list of ["projects", "directories", "posts"]) assert.ok(hrefs.some(h => h.replace(/\/$/, "").endsWith(`/${list}`)), list);
  }
});

test("the whole row of a group opens its list, the count included", () => {
  for (const path of ["index.html", "vi/index.html"]) {
    const summaries = [...read(path).matchAll(/<summary[\s\S]*?<\/summary>/g)].map(m => m[0]);
    assert.ok(summaries.length >= 3, path);
    for (const summary of summaries) assert.match(summary, /<a [^>]*>[\s\S]*data-count=[\s\S]*<\/a>/, path);
  }
});

test("only the first group and the group being read are open in the tree", () => {
  const open = (path: string) =>
    [...read(path).match(/<aside[^>]*id="site-tree"[\s\S]*?<\/aside>/)![0].matchAll(/<details([^>]*)>/g)].map(m => /\bopen\b/.test(m[1]));
  assert.deepEqual(open("vi/index.html"), [true, false, false]);
  assert.deepEqual(open("vi/directories/index.html"), [true, true, false]);
  assert.deepEqual(open("posts/claude-code-prompt-cache-ttl-cost/index.html"), [true, false, true]);
});

test("a list row shows a logo, a name, a state and where it lives", () => {
  const main = read("vi/directories/index.html").match(/<main[\s\S]*<\/main>/)![0];
  const rows = [...main.matchAll(/<li[\s\S]*?<\/li>/g)].map(m => m[0]);
  assert.equal(rows.length, 4);
  for (const row of rows) {
    assert.match(row, /data-logo/);
    assert.match(row, /đang chạy/);
    assert.match(row, /class="[^"]*host[^"]*"[^>]*>\s*[a-z.]+/);
  }
});

test("every page asks before counting visits, in the page language", () => {
  for (const path of ["index.html", "posts/translate-file-permissions-linux/index.html", "404.html"]) {
    const html = read(path);
    assert.match(html, /id="consent-banner"[^>]*hidden/, path);
    assert.match(html, /Can I count this visit\?/, path);
    assert.match(html, /data-consent="granted"/, path);
    assert.match(html, /data-consent="denied"/, path);
    assert.match(html, /data-consent-open/, path);
  }
  assert.match(read("vi/index.html"), /Cho mình đếm lượt xem nhé\?/);
});

test("no page loads Google Analytics from its HTML", () => {
  for (const path of ["index.html", "vi/index.html"]) {
    assert.doesNotMatch(read(path), /<script[^>]*googletagmanager\.com/, path);
  }
});

test("titles, descriptions and headings of every indexed page fit a search result", () => {
  const unescape = (text: string) =>
    text.replace(/&#39;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const problems: string[] = [];
  for (const url of sitemapUrls()) {
    const path = new URL(url).pathname;
    // The owner's own words are final: a post he finished must never fail here.
    const post = path.match(/^\/(vi\/)?posts\/([^/]+)\/$/);
    const source = post && new URL(`../src/content/posts/${post[1] ? "vi" : "en"}/${post[2]}.md`, import.meta.url);
    if (source && existsSync(source) && /^ownerDone:/m.test(readFileSync(source, "utf8"))) continue;
    const html = read(`${path.slice(1)}index.html`);
    const title = [...unescape(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "")].length;
    const description = [...unescape(descriptionOf(html) ?? "")].length;
    if (title < 1 || title > 60) problems.push(`${path} title ${title}`);
    if (description < 70 || description > 160) problems.push(`${path} description ${description}`);
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map(m => Number(m[1]));
    levels.forEach((level, i) => {
      if (i > 0 && level > levels[i - 1] + 1) problems.push(`${path} h${levels[i - 1]} to h${level}`);
    });
  }
  assert.deepEqual(problems, []);
});

test("a prompt in a post wraps, so a reader sees all of it; code keeps its lines", () => {
  const blocks = (slug: string) =>
    [...read(`posts/${slug}/index.html`).matchAll(/<pre class="([^"]*astro-code[^"]*)"[^>]*data-language="([^"]+)"/g)].map(
      ([, classes, lang]) => ({ lang, wraps: classes.split(" ").includes("wrap-lines") })
    );
  assert.deepEqual(blocks("llm-simplified-technical-english-eval")[0], { lang: "text", wraps: true });
  for (const slug of ["claude-code-hook-blocks-git-commit-all", "netlify-to-cloudflare-workers-keep-old-urls"]) {
    const found = blocks(slug);
    assert.ok(found.length > 0, slug);
    assert.ok(found.every(block => !block.wraps), slug);
  }
});
