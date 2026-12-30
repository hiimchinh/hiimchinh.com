import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import config from "@/config";
import { contributionGrid } from "@/utils/contribution-grid";
import { contributions } from "@/data/contributions";

export const GET: APIRoute = async context => {
  const fonts = fontData["--font-google-sans-code"];
  const regularFontPath = getFontPathByWeight(fonts, 400);
  const boldFontPath = getFontPathByWeight(fonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const [regularData, boldData] = await Promise.all([
    fetch(experimental_getFontFileURL(regularFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(boldFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
  ]);

  // The site card: name, the role sought and the year of work as a heatmap,
  // so a shared link shows the proof before anyone clicks.
  const grid = contributionGrid(contributions.days, []);
  const shades = ["#e6e6e6", "#b3d1e6", "#80b4d6", "#4090c1", "#006cac"];
  const cell = 17;
  const gap = 4;
  const heatmap = {
    type: "div",
    props: {
      style: { display: "flex", gap: `${gap}px` },
      children: grid.weeks.map(week => ({
        type: "div",
        props: {
          style: { display: "flex", flexDirection: "column", gap: `${gap}px` },
          children: week.map(day => ({
            type: "div",
            props: {
              style: {
                width: `${cell}px`,
                height: `${cell}px`,
                borderRadius: "3px",
                background: day ? shades[day.level] : "transparent",
              },
            },
          })),
        },
      })),
    },
  };
  const asOf = new Date(contributions.asOf).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: config.site.timezone,
  });
  const text = (children: string, style: Record<string, unknown>) => ({
    type: "div",
    props: { style: { display: "flex", ...style }, children },
  });

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          background: "#fdfdfd",
          color: "#282728",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "Google Sans Code",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column" },
              children: [
                text("Open to remote roles", {
                  fontSize: 26,
                  color: "#15803d",
                }),
                text(config.site.title, {
                  fontSize: 76,
                  fontWeight: 700,
                  marginTop: 8,
                }),
                text("AI / backend engineer", { fontSize: 34 }),
              ],
            },
          },
          heatmap,
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontSize: 26,
              },
              children: [
                text(
                  `${contributions.totalContributions.toLocaleString("en-US")} GitHub contributions · as of ${asOf}`,
                  {}
                ),
                text(new URL(config.site.url).hostname, { fontWeight: 700 }),
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        {
          name: "Google Sans Code",
          data: regularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Google Sans Code",
          data: boldData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
