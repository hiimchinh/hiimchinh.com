import type { APIRoute } from "astro";
import config from "@/config";
import { ownSoftware, priceList } from "@/data/directories";
import { getLocalizedPosts } from "@/utils/getLocalizedPosts";
import { getProjects } from "@/utils/getProjects";
import { splitLocale } from "@/utils/locale-posts";
import { postMarkdownUrl } from "@/utils/agentText";

// llmstxt.org format: a short index of the site for language models.
export const GET: APIRoute = async () => {
  const posts = await getLocalizedPosts("en");
  const projects = await getProjects("en");
  const site = config.site.url;

  const lines = [
    `# ${config.site.title}`,
    "",
    `> ${config.site.description}`,
    "",
    "Personal site of Chinh Hoang (Hoàng Minh Chính): blog and portfolio of his work at Stringee and Cogover. English is the primary language; some pages have Vietnamese versions under /vi/.",
    "",
    "## Posts",
    "",
    ...posts.map(
      p => `- [${p.data.title}](${postMarkdownUrl(p)}): ${p.data.description}`
    ),
    "",
    "## Projects",
    "",
    ...projects.map(
      p =>
        `- [${p.data.title}](${new URL(`projects/${splitLocale(p.id).slug}/`, site).href}): ${p.data.summary}`
    ),
    "",
    "## Directories",
    "",
    ...ownSoftware.map(d => `- [${d.title.en}](${d.url}): ${d.short.en}`),
    `- [${priceList.title.en}](${new URL(`directories/${priceList.slug}/`, site).href}): ${priceList.short.en}`,
    "",
    "## Optional",
    "",
    `- [About](${new URL("about/", site).href}): who I am and how to reach me`,
    `- [Quick answers](${new URL("faq/", site).href}): who Chinh Hoang is and what he does`,
    `- [Full text of every post](${new URL("llms-full.txt", site).href})`,
    `- [RSS](${new URL("rss.xml", site).href})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
