import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

// The site shows Chinh's work at Stringee, Cogover and his own company HC Labs
// (Colliedesk and the ERP for the Hảo Đạt tea cooperative, which the owner chose
// to name on 31 December 2026; hclabs.co names it too). It must not name any
// other customer, nor side products the owner has not chosen to show.
const NAMED =
  /\b(Portside|1Mạch|1Mach|Rinh|VIB|TPBank|HDBank|Hanwha Life|PTI|Be Finance|chehaodat)\b/i;
const HAO_DAT = /Hảo Đạt|Hao Dat/i;

async function collectFiles(dir: URL): Promise<URL[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: URL[] = [];
  for (const entry of entries) {
    const child = new URL(entry.name, `${dir.href}/`);
    if (entry.isDirectory()) files.push(...(await collectFiles(child)));
    else if (/\.(astro|tsx?|jsx?|mdx?)$/.test(entry.name)) files.push(child);
  }
  return files;
}

async function offendersFor(pattern: RegExp) {
  const roots = [
    new URL("../src/", import.meta.url),
    new URL("../astro-paper.config.ts", import.meta.url),
  ];
  const files = [roots[1], ...(await collectFiles(roots[0]))];
  const offenders: string[] = [];
  for (const file of files) {
    if (pattern.test(await readFile(file, "utf8"))) {
      offenders.push(file.pathname.split("/hiimchinh.com/").at(-1)!);
    }
  }
  return offenders.sort();
}

test("public copy does not name own companies, side products or customers", async () => {
  assert.deepEqual(await offendersFor(NAMED), []);
});

test("Hảo Đạt is named as a project, never in a post with internal numbers", async () => {
  const files = await offendersFor(HAO_DAT);
  assert.ok(files.some(file => file.endsWith("projects/en/hao-dat-erp.md")));
  assert.deepEqual(
    files.filter(file => file.includes("content/posts/")),
    []
  );
});
