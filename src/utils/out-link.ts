/** Sites of ours that count where a visitor came from. */
const OWN = /^(www\.)?(outbounddept\.com|colliedesk\.com|hclabs\.co)$/;

/**
 * The same address with the page (`utm_campaign`) and the spot on it
 * (`utm_content`) that sent the visitor. Any other link stays as it is.
 */
export function outLink(href: string, pathname: string, place: string): string {
  if (!URL.canParse(href)) return href;
  const url = new URL(href);
  if (!OWN.test(url.hostname) || url.searchParams.has("utm_source")) {
    return href;
  }
  const page = pathname
    .replace(/\.html$/, "")
    .replace(/^\/+|\/+$/g, "")
    .replaceAll("/", "-");
  url.searchParams.set("utm_source", "hiimchinh");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", page || "home");
  url.searchParams.set("utm_content", place);
  return url.href;
}
