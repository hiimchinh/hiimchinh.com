import { getRelativeLocaleUrl } from "astro:i18n";
import { stripLocale } from "./withBase";

/**
 * The path the visitor asked for. The i18n fallback renders /vi/ from the
 * English route, so Astro.url alone holds the English path there.
 */
export function requestedPath(pathname: string, locale: string): string {
  return getRelativeLocaleUrl(
    locale,
    stripLocale(pathname, "vi").replace(/^\//, "")
  );
}
