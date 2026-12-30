import {
  CONSENT_KEY,
  GA_MEASUREMENT_ID,
  analyticsAllowed,
  contactChannel,
  gaCookieNames,
  parseConsent,
  type Consent,
} from "@/utils/analytics";

type GaWindow = Record<string, unknown> & { dataLayer?: unknown[] };
const ga = window as unknown as GaWindow;

let choice: Consent | null = null;
try {
  choice = parseConsent(localStorage.getItem(CONSENT_KEY));
} catch {
  // Storage is blocked: the choice lasts for this page load only.
}

let loaded = false;
let previousUrl = document.referrer;

const allowed = () => analyticsAllowed(location.hostname, choice);

// gtag.js reads Arguments objects from the dataLayer, not arrays.
function gtag(..._args: unknown[]): void {
  (ga.dataLayer ??= []).push(arguments);
}

function load(): void {
  loaded = true;
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(script);
}

// The tag reports the first view itself (it does so even with send_page_view
// false, checked 31 December 2026). Later views are sent here and not by GA's
// history listener, which fires before the new title is in place; that listener
// is switched off on the GA4 stream.
function pageView(): void {
  if (!allowed()) return;
  if (loaded) {
    gtag("event", "page_view", {
      page_location: location.href,
      page_title: document.title,
      page_referrer: previousUrl,
    });
  } else {
    load();
  }
  previousUrl = location.href;
}

function showBanner(visible: boolean): void {
  const banner = document.getElementById("consent-banner");
  if (banner) banner.hidden = !visible;
}

function choose(next: Consent): void {
  const changed = next !== choice;
  choice = next;
  try {
    localStorage.setItem(CONSENT_KEY, next);
  } catch {
    // Storage is blocked: keep the choice in memory.
  }
  showBanner(false);
  ga[`ga-disable-${GA_MEASUREMENT_ID}`] = next === "denied";
  if (next === "denied") {
    for (const name of gaCookieNames(document.cookie)) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}`;
    }
  } else if (changed) {
    pageView();
  }
}

document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target : null;
  const button = target?.closest<HTMLElement>("[data-consent]");
  const answer = parseConsent(button?.dataset.consent ?? null);
  if (answer) return choose(answer);
  if (target?.closest("[data-consent-open]")) return showBanner(true);

  const href = target?.closest("a[href]")?.getAttribute("href");
  const channel = href ? contactChannel(href) : null;
  if (channel && allowed()) {
    gtag("event", "contact_click", { cta_channel: channel });
  }
});

// Fires on the first load and after every client-side navigation.
document.addEventListener("astro:page-load", () => {
  showBanner(choice === null);
  pageView();
});
