/** GA4 web stream of hiimchinh.com. Public: it is visible in every request. */
export const GA_MEASUREMENT_ID = "G-GY7RZMGB8Y";
export const CONSENT_KEY = "analytics-consent";

const LIVE_HOST = "hiimchinh.com";

export type Consent = "granted" | "denied";
export type ContactChannel = "email" | "phone" | "zalo" | "booking";

export function parseConsent(raw: string | null): Consent | null {
  return raw === "granted" || raw === "denied" ? raw : null;
}

/** Previews and local builds never report, so they cannot pollute the numbers. */
export function analyticsAllowed(
  hostname: string,
  consent: Consent | null
): boolean {
  return hostname === LIVE_HOST && consent === "granted";
}

/** How a link starts a conversation with Chinh, or null when it does not. */
export function contactChannel(href: string): ContactChannel | null {
  if (/^mailto:[^?]/i.test(href)) return "email";
  if (/^tel:./i.test(href)) return "phone";
  if (!URL.canParse(href)) return null;
  const { hostname } = new URL(href);
  if (hostname === "zalo.me") return "zalo";
  if (hostname === "cal.com") return "booking";
  return null;
}

export function gaCookieNames(cookieHeader: string): string[] {
  return cookieHeader
    .split(";")
    .map(part => part.split("=")[0].trim())
    .filter(name => name === "_ga" || name.startsWith("_ga_"));
}
