import { getRelativeLocaleUrl } from "astro:i18n";
import { useTranslations } from "@/i18n";
import { directories } from "@/data/directories";
import { toLocale } from "./getLocalizedPosts";
import { getProjects } from "./getProjects";
import { splitLocale } from "./locale-posts";

/** What a row, the site tree and the page of a project or a tool share. */
export type Item = {
  slug: string;
  /** The page on this site. */
  href: string;
  name: string;
  short: string;
  live: boolean;
  state: string;
  /** Where it lives, and the link to it; the price list is a page of ours. */
  host: string;
  url?: string;
};

export const hostOf = (url: string) => new URL(url).host.replace(/^www\./, "");

export async function getProjectItems(
  value: string | undefined
): Promise<Item[]> {
  const locale = toLocale(value);
  const t = useTranslations(locale);
  return (await getProjects(locale)).map(({ id, data }) => {
    const { slug } = splitLocale(id);
    const live = data.status === "active";
    return {
      slug,
      href: getRelativeLocaleUrl(locale, `projects/${slug}`),
      name: data.navTitle ?? data.title,
      short: data.short,
      live,
      state: live
        ? t.project.live
        : (data.period ?? t.projectStatus[data.status]),
      host: data.url ? hostOf(data.url) : "",
      url: data.url,
    };
  });
}

export function getDirectoryItems(value: string | undefined): Item[] {
  const locale = toLocale(value);
  const t = useTranslations(locale);
  return directories.map(({ slug, title, short, url }) => ({
    slug,
    href: getRelativeLocaleUrl(locale, `directories/${slug}`),
    name: title[locale],
    short: short[locale],
    live: true,
    state: t.project.live,
    host: hostOf(url ?? "https://hiimchinh.com"),
    url,
  }));
}
