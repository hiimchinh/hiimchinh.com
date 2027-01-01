import { languageCookie, parseLanguage } from "@/utils/language";

// Runs before the browser follows the link, so the next page already knows.
document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target : null;
  const link = target?.closest<HTMLElement>("[data-language-switch]");
  const language = parseLanguage(link?.lang);
  if (language) document.cookie = languageCookie(language);
});
