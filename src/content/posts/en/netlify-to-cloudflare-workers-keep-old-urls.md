---
title: "How to move a static site from Netlify to Cloudflare Workers without breaking old URLs"
description: "Serve a static site as Workers static assets, keep every old URL with a _redirects file and a test that fails when a redirect goes missing, then switch the domain and check it with curl."
pubDatetime: 2026-10-14T17:30:00+07:00
featured: true
tags: ["cloudflare", "netlify"]
audience: "Developers with a static site on Netlify who want to move it to Cloudflare Workers"
seoTitle: "Move a static site from Netlify to Cloudflare Workers"
seoDescription: "Serve a static site as Workers static assets, keep every old URL with a _redirects file and a test for it, then switch the domain and check it with curl."
readerQuestions:
  - "Do I need to write any Worker code to host my static site on Cloudflare Workers?"
  - "My site uses Netlify Forms for a contact form. Can I move it to Workers following this guide?"
  - "My redirects are defined in netlify.toml, not in a _redirects file. What should I do?"
  - "After switching the domain, how do I check the migration worked? Give me exact commands and the expected results."
  - "I have a Next.js site with server-side rendering on Netlify. Does this guide apply to me?"
readerCheck:
  date: 2026-12-31
  full: 5
  total: 5
---

If your static site runs on Netlify and you want it on Cloudflare, you can serve it from a Worker with no Worker code at all. The build output goes up as static assets, and Cloudflare serves it.

The risky part is the URLs. Every link to your site from search results, old tweets and other blogs points at a path. If the new site changes that path and you do not redirect it, the link is dead and you will not get an error about it.

I moved my personal site this way in October 2026: an old Hugo site on Netlify, rebuilt with Astro, now on Workers. The steps work for any static site generator, because Workers only sees the folder of built files.

## Does this guide apply to you?

It applies when your site is **fully static**: the build produces a folder of HTML, CSS, JavaScript and images, and no page needs a server to render it. For a Next.js site with server-side rendering, follow Cloudflare's guide for that framework instead.

These Netlify features do **not** move with the files. Check for each one before you switch the domain:

| On Netlify                                                         | On Workers static assets                                                                                                                                                                  |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Netlify Forms                                                      | Does not exist. Submissions stop arriving after the switch, with no error. Move the form to a hosted form service first, or leave this guide: receiving forms yourself needs Worker code. |
| Functions, Edge Functions, Identity                                | Do not exist. They need Worker code, which is outside this guide.                                                                                                                         |
| Redirects in `netlify.toml`                                        | Not read. Convert each rule to a line in `_redirects` (step 3).                                                                                                                           |
| Headers in `netlify.toml`                                          | Not read. Move them to a `_headers` file in the build folder.                                                                                                                             |
| `_redirects` rules by country, language, cookie or query parameter | Not supported. Plain redirects, `*` and `:name` work.                                                                                                                                     |

Everything in the build folder becomes public. Check that it holds no files you do not want to publish.

## 1. Serve the build folder as static assets

Put this in `wrangler.jsonc` in the root of your project. Change `name`, and `directory` if your build folder is not `dist`:

```jsonc
{
  "name": "my-site",
  "compatibility_date": "2026-10-01",
  "workers_dev": true,
  "assets": {
    "directory": "./dist",
    "html_handling": "auto-trailing-slash",
    "not_found_handling": "404-page",
  },
}
```

- `auto-trailing-slash` serves `about/index.html` at `/about/`. Most static site generators use this URL shape, so your existing paths keep working.
- `404-page` returns your built `404.html` with a real 404 status.

Build the site, then run `npx wrangler login` once and `npx wrangler deploy`. The site is now on a `workers.dev` address, so you can check it before you touch the domain.

## 2. List every old URL that changes

Compare the old site's `sitemap.xml` with the new one: every path that is only in the old file needs a redirect. Then add what a sitemap leaves out. The feed is easy to forget: mine moved from `/index.xml` to `/rss.xml`, and anyone who subscribed in a reader stops getting posts if the feed URL dies.

## 3. Redirect them with a `_redirects` file

Workers reads a `_redirects` file from the build folder. The format is the one Netlify uses: source, destination, status code. Some of mine:

```text
/2021/05/translate_file_permissions_linux/ /posts/translate-file-permissions-linux/ 301
/2021/05/translate_file_permissions_linux /posts/translate-file-permissions-linux/ 301
/index.xml /rss.xml 301
```

- **List each path with and without the trailing slash.** Links in the wild use both.
- **Use 301, not 302.** A 301 tells search engines the move is permanent.

Put the file where your generator copies static files into the build folder. In Astro that is `public/`.

If your redirects are in `netlify.toml`, each `[[redirects]]` block becomes one line. A block with `from = "/post/*"`, `to = "/posts/:splat"` and `status = 301` becomes:

```text
/post/* /posts/:splat 301
```

A redirect dies quietly when someone renames a post or cleans up a line. My build has a test that reads `_redirects` from the build folder and fails when one of the old URLs is missing.

## 4. Switch the domain

Your domain has to be on Cloudflare DNS first. If it is not, add it to Cloudflare, check that the imported records match, and change the nameservers at your registrar. The site keeps running on Netlify while you do that.

The record for your site must be proxied (the orange cloud), or the next step has no effect.

Mine was already a proxied `CNAME` pointing at Netlify. I left that record alone and added a route from `hiimchinh.com/*` to the Worker. In the dashboard, you open the Worker, then **Settings → Domains & Routes → Add → Route**. The route catches every request before it reaches Netlify. To go back, delete the route and Netlify serves the site again.

If `www` was redirected by Netlify, add a [redirect rule](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/) for it in Cloudflare, and keep its DNS record proxied.

Once you trust the new site, Cloudflare recommends a [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) over a route when the Worker is the whole site. I still use the route.

## 5. Check the live site with curl

The dashboard tells you a deploy succeeded. It does not tell you where the domain points. Check from outside, with your own domain and an old path:

```bash
curl -sI https://example.com/
curl -sI https://example.com/an/old/path/
```

- **Home page:** `HTTP/2 200` and no `x-nf-request-id` header. If that header is there, the request still reaches Netlify. `server: cloudflare` alone proves nothing, because it also appears when Cloudflare sits in front of Netlify.
- **Old path:** `HTTP/2 301` and a `location:` line with the new path.

Do the second check for every line in your `_redirects` file, not only one.

## 6. Disconnect the Netlify site

My Netlify site was still connected to the GitHub repository, so every pull request kept getting failing Netlify checks. After this Netlify builds no new version, so going back means the last one it built:

1. In Netlify, open the project and go to **Project configuration → Developer settings → Repository**.
2. Select **Manage repository → Unlink repository**.
3. In GitHub, open [Settings → Applications → Installed GitHub Apps](https://github.com/settings/installations), select **Configure** next to Netlify, and remove the repository. If no other repository uses Netlify, select **Uninstall** instead.

Old commits keep their failed Netlify statuses. New pull requests no longer get Netlify checks.
