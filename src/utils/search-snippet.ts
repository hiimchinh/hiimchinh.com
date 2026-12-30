/** Google cuts a title after about 60 characters and a description after 160. */
export const MAX_TITLE = 60;
export const MIN_DESCRIPTION = 70;
export const MAX_DESCRIPTION = 160;

/** The page title for search results; the site name gives way to a long title. */
export function searchTitle(title: string, siteName: string): string {
  const full = `${title} | ${siteName}`;
  return [...full].length <= MAX_TITLE ? full : title;
}
