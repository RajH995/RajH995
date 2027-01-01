import { mkdirSync, writeFileSync } from "node:fs";
import { PROJECTS } from "./projects.ts";
import { renderReadme } from "./readme.ts";
import { renderBanner, renderCard } from "./svg.ts";

const root = new URL("../", import.meta.url);
mkdirSync(new URL("assets/", root), { recursive: true });

writeFileSync(
  new URL("assets/banner.svg", root),
  renderBanner("Rajeev Hotlani", ["I build software for things that fly.", "UC Berkeley M.E.T."]),
);
for (const project of PROJECTS) {
  writeFileSync(new URL(`assets/${project.id}.svg`, root), renderCard(project));
}
writeFileSync(new URL("README.md", root), renderReadme(PROJECTS));
