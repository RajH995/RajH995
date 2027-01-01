/** Every project card on the profile. Edit here, then run `npm run build`. */

export type Motif = "signal" | "helix" | "peaks" | "orbit" | "circuit" | "funnel";

export interface Project {
  id: string;
  title: string;
  /** Category label in the card's corner. */
  label: string;
  /** Two short lines; SVG text does not wrap. */
  lines: [string, string];
  stat: string;
  stack: string[];
  /** Dark-to-bright gradient. White text must stay readable on both ends. */
  colors: [string, string];
  motif: Motif;
  href: string;
  isPublic: boolean;
}

const SITE = "https://rajh995.github.io";
const GITHUB = "https://github.com/RajH995";

export const PROJECTS: Project[] = [
  {
    id: "argus",
    title: "Argus",
    label: "AI + SECURITY",
    lines: ["Catches forged rocket telemetry that", "still passes every checksum."],
    stat: "0 false alarms across 18 clean runs",
    stack: ["Python", "PyTorch", "TensorRT", "Kubernetes"],
    colors: ["#6d1135", "#c81e4a"],
    motif: "signal",
    href: `${GITHUB}/valid-but-wrong`,
    isPublic: true,
  },
  {
    id: "flight",
    title: "Flight RH-28",
    label: "WEB + GRAPHICS",
    lines: ["My portfolio, flown as a rocket launch", "from liftoff to tower catch."],
    stat: "One canvas, no framework",
    stack: ["TypeScript", "Canvas", "Vite", "Vitest"],
    colors: ["#2e1a78", "#7038d8"],
    motif: "orbit",
    href: `${GITHUB}/RajH995.github.io`,
    isPublic: true,
  },
  {
    id: "nasa",
    title: "Space RNA-seq",
    label: "RESEARCH",
    lines: ["How plants rewire their genes in orbit,", "from NASA GeneLab data."],
    stat: "36 samples, 14,157 genes analyzed",
    stack: ["Python", "pandas", "PyDESeq2", "Jupyter"],
    colors: ["#064a45", "#0b7a66"],
    motif: "helix",
    href: `${GITHUB}/NASA-Research`,
    isPublic: true,
  },
  {
    id: "trailmatrix",
    title: "TrailMatrix",
    label: "MOBILE + BACKEND",
    lines: ["A Pacific Crest Trail app that keeps", "working with zero bars of signal."],
    stat: "5 trail sections mapped offline",
    stack: ["React Native", "FastAPI", "SQLite", "Mapbox"],
    colors: ["#7a2f06", "#bd500c"],
    motif: "peaks",
    href: `${SITE}/#trailmatrix`,
    isPublic: false,
  },
  {
    id: "avionics",
    title: "Hotfire Avionics",
    label: "FIRMWARE + PCB",
    lines: ["Valve encoder and Ethernet switch boards", "for a student liquid rocket engine."],
    stat: "100 Hz link, 131 firmware tests",
    stack: ["C", "ESP-IDF", "FreeRTOS", "KiCad"],
    colors: ["#0b3a75", "#1668c7"],
    motif: "circuit",
    href: `${SITE}/#star`,
    isPublic: false,
  },
  {
    id: "marketplace",
    title: "Sneaker Market",
    label: "PAYMENTS",
    lines: ["Sneaker marketplace built so that no", "sale is ever counted twice."],
    stat: "25 simultaneous clicks, 1 sale",
    stack: ["Next.js", "Stripe", "MongoDB", "Java"],
    colors: ["#701a63", "#b5258f"],
    motif: "funnel",
    href: `${SITE}/#marketplace`,
    isPublic: false,
  },
];
