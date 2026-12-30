/**
 * The mark in front of a project or a tool: an image, a drawn icon (24 px
 * paths) or the first letter of the name.
 */
export type Mark = { src: string } | { paths: string[] } | { letter: string };

export const marks: Record<string, Mark> = {
  "hao-dat-erp": {
    paths: [
      "M5 21c.5 -4.5 2.5 -8 7 -10",
      "M9 18c6.2 0 10.500 -3.300 11 -12v-2h-4c-9 0 -12 4 -12 9c0 1 0 3 2 5h3z",
    ],
  },
  colliedesk: { src: "/logos/colliedesk.svg" },
  cogover: { letter: "C" },
  stringee: { letter: "S" },
  "custom-software": {
    paths: [
      "M4 5a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1z",
      "M4 10h16M10 4v16",
    ],
  },
  "website-check": {
    paths: [
      "M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z",
      "M11 4h2M12 17v.01",
    ],
  },
  "ocop-score": {
    paths: [
      "M12 17.750l-6.172 3.245l1.179 -6.873l-5 -4.867l6.900 -1l3.086 -6.253l3.086 6.253l6.900 1l-5 4.867l1.179 6.873z",
    ],
  },
  "helpdesk-export": {
    paths: [
      "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",
      "M7 11l5 5l5 -5M12 4v12",
    ],
  },
  "thue-ho": {
    paths: [
      "M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2z",
      "M9 7h6M9 11h6M13 15h2",
    ],
  },
  "laravel-model-sync": {
    paths: [
      "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0",
      "M4 6v6a8 3 0 0 0 16 0v-6M4 12v6a8 3 0 0 0 16 0v-6",
    ],
  },
  "business-software-vietnam": {
    paths: [
      "M7.500 7.500m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M3 6v5.172a2 2 0 0 0 .586 1.414l7.710 7.710a2.410 2.410 0 0 0 3.408 0l5.592 -5.592a2.410 2.410 0 0 0 0 -3.408l-7.710 -7.710a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z",
    ],
  },
};
