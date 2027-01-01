/** The language a visitor chose with the switch; kept so it is asked only once. */
const COOKIE = "lang";
const YEAR_IN_SECONDS = 31_536_000;

export type Language = "en" | "vi";

export function parseLanguage(raw: string | undefined): Language | null {
  return raw === "en" || raw === "vi" ? raw : null;
}

export function languageCookie(language: Language): string {
  return `${COOKIE}=${language}; Path=/; Max-Age=${YEAR_IN_SECONDS}; SameSite=Lax; Secure`;
}

export function chosenLanguage(cookieHeader: string | null): Language | null {
  const pair = (cookieHeader ?? "")
    .split(";")
    .map(part => part.trim().split("="))
    .find(([name]) => name === COOKIE);
  return parseLanguage(pair?.[1]);
}

/**
 * The Vietnamese address for a visitor who opens an English page from outside
 * the site, or null when the page is served as asked. Their own choice comes
 * first, then the country. Only browsers ask for text/html, so monitors,
 * scripts and feed readers always get the address they requested.
 */
export function vietnameseAddress(
  request: Request,
  country: string | undefined
): URL | null {
  const url = new URL(request.url);
  const { headers, method } = request;
  if (method !== "GET" && method !== "HEAD") return null;
  if (!headers.get("accept")?.includes("text/html")) return null;
  // A link inside the site was clicked on purpose, and this also keeps the
  // switch working when the browser blocks cookies.
  if (headers.get("sec-fetch-site") === "same-origin") return null;
  if (/^\/vi(\/|$)/.test(url.pathname)) return null;
  if (/\.[^/]+$/.test(url.pathname)) return null;

  const language =
    chosenLanguage(headers.get("cookie")) ?? (country === "VN" ? "vi" : "en");
  if (language !== "vi") return null;
  url.pathname = `/vi${url.pathname.replace(/\/*$/, "/")}`;
  return url;
}
