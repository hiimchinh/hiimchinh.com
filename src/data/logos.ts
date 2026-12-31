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
  "outbound-dept": { src: "/logos/outbound-dept.svg" },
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
  "helpdesk-export": {
    paths: [
      "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",
      "M7 11l5 5l5 -5M12 4v12",
    ],
  },
  "laravel-model-sync": {
    paths: [
      "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0",
      "M4 6v6a8 3 0 0 0 16 0v-6M4 12v6a8 3 0 0 0 16 0v-6",
    ],
  },
};
