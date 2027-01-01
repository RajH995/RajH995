import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { PROJECTS } from "../src/projects.ts";
import { renderReadme } from "../src/readme.ts";
import { escapeXml, renderCard } from "../src/svg.ts";

const root = new URL("../", import.meta.url);

function contrastWithWhite(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

test("white card text is readable on every gradient color", () => {
  for (const { id, colors } of PROJECTS) {
    for (const color of colors) assert.ok(contrastWithWhite(color) >= 4.5, `${id} ${color}`);
  }
});

test("project ids are unique, since they name files and gradients", () => {
  assert.equal(new Set(PROJECTS.map((p) => p.id)).size, PROJECTS.length);
});

test("only public projects link to a repository", () => {
  for (const p of PROJECTS) assert.equal(p.href.startsWith("https://github.com/"), p.isPublic, p.id);
});

test("card text is escaped", () => {
  assert.equal(escapeXml(`a & <b> "c"`), "a &amp; &lt;b&gt; &quot;c&quot;");
  assert.ok(renderCard({ ...PROJECTS[0], title: "A & B" }).includes("A &amp; B"));
});

test("committed README matches the source, and its images exist", () => {
  const readme = readFileSync(new URL("README.md", root), "utf8");
  assert.equal(readme, renderReadme(PROJECTS), "run npm run build");
  for (const [, path] of readme.matchAll(/src="(assets\/[^"]+)"/g)) assert.ok(existsSync(new URL(path, root)), path);
});
