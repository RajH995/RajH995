import type { Motif, Project } from "./projects.ts";

const FONT = `font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }";

export const CARD = { width: 410, height: 216 };

export function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Small line drawings, each in a 120 x 70 box. */
const MOTIFS: Record<Motif, () => string> = {
  signal: () =>
    `<path d="M0 42 H24 L32 30 L40 42 H56 L64 4 L73 66 L80 42 H120"/><circle cx="64" cy="4" r="4" fill="#fff"/>`,
  orbit: () =>
    `<path d="M4 68 C24 14 78 -6 116 22"/><circle cx="4" cy="68" r="4" fill="#fff"/><circle cx="44" cy="20" r="4" fill="#fff"/><circle cx="116" cy="22" r="4" fill="#fff"/>`,
  helix: () => {
    const wave = (sign: number) =>
      Array.from({ length: 31 }, (_, i) => `${i * 4},${(35 + sign * 26 * Math.sin((i / 30) * Math.PI * 3)).toFixed(1)}`).join(" ");
    const rungs = Array.from({ length: 13 }, (_, i) => {
      const x = 5 + i * 9.2;
      const dy = 26 * Math.sin((x / 120) * Math.PI * 3);
      return `<path d="M${x.toFixed(1)} ${(35 - dy).toFixed(1)} V${(35 + dy).toFixed(1)}" opacity=".55"/>`;
    }).join("");
    return `<polyline points="${wave(1)}"/><polyline points="${wave(-1)}"/>${rungs}`;
  },
  peaks: () =>
    `<path d="M0 66 L34 20 L52 44 L80 4 L120 66 Z"/><path d="M70 18 L79 25 L90 20"/><path d="M8 66 C40 54 56 62 74 46" stroke-dasharray="4 5"/>`,
  circuit: () =>
    `<rect x="40" y="15" width="40" height="40" rx="5"/>` +
    [23, 35, 47].map((y) => `<path d="M40 ${y} H14 M80 ${y} H106"/><circle cx="10" cy="${y}" r="4"/><circle cx="110" cy="${y}" r="4"/>`).join(""),
  funnel: () =>
    [6, 20, 35, 50, 64].map((y) => `<path d="M4 ${y} C40 ${y} 44 35 80 35"/><circle cx="4" cy="${y}" r="3" fill="#fff"/>`).join("") +
    `<path d="M80 35 H102"/><circle cx="110" cy="35" r="7" fill="#fff"/>`,
};

export function renderCard(project: Project): string {
  const { id, title, label, lines, stat, stack, colors, motif, isPublic } = project;
  const { width, height } = CARD;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(`${title}: ${lines.join(" ")}`)}">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="14" fill="url(#${id})"/>
  <g transform="translate(284 22) scale(.85)" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".6">${MOTIFS[motif]()}</g>
  <g ${FONT} fill="#fff">
    <text x="24" y="38" font-size="12" font-weight="700" letter-spacing=".8">${escapeXml(label)}</text>
    <text x="24" y="78" font-size="25" font-weight="700">${escapeXml(title)}</text>
    <text x="24" y="112" font-size="15.5">${escapeXml(lines[0])}</text>
    <text x="24" y="133" font-size="15.5">${escapeXml(lines[1])}</text>
    <text x="24" y="163" font-size="15" font-weight="700">${escapeXml(stat)}</text>
    <text x="24" y="194" font-size="12.5">${escapeXml(stack.join("  /  "))}</text>
    <text x="${width - 24}" y="194" font-size="12.5" font-weight="700" text-anchor="end">${isPublic ? "View code" : "Private code"}</text>
  </g>
</svg>
`;
}

/** Deterministic pseudo-random numbers, so rebuilding never changes the stars. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

export function renderBanner(name: string, lines: string[]): string {
  const random = seeded(2028);
  const stars = Array.from({ length: 90 }, () => {
    const delay = (random() * 5).toFixed(1);
    return `<circle cx="${(random() * 1200).toFixed(0)}" cy="${(random() * 230).toFixed(0)}" r="${(0.7 + random() * 1.5).toFixed(1)}" style="animation-delay:-${delay}s"/>`;
  }).join("");
  const waypoints = [
    [738, 282, "#ffd166"],
    [796, 197, "#ff8fab"],
    [881, 132, "#7ee8fa"],
    [985, 92, "#a6f0c6"],
  ]
    .map(([x, y, color]) => `<circle cx="${x}" cy="${y}" r="8" fill="${color}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360" role="img" aria-label="${escapeXml(`${name}. ${lines.join(" ")}`)}">
  <style>
    .stars circle { animation: twinkle 5s ease-in-out infinite; }
    .flame { animation: flicker .5s ease-in-out infinite alternate; transform-origin: 0 24px; }
    @keyframes twinkle { 50% { opacity: .25; } }
    @keyframes flicker { to { transform: scaleY(1.35); } }
    ${REDUCED_MOTION}
  </style>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2=".25" y2="1">
      <stop offset="0" stop-color="#0a0f33"/><stop offset=".42" stop-color="#35207a"/><stop offset=".72" stop-color="#a62a7c"/><stop offset="1" stop-color="#ff8a4c"/>
    </linearGradient>
    <linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="700" y1="360" x2="1090" y2="76">
      <stop offset="0" stop-color="#ffd166"/><stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <clipPath id="frame"><rect width="1200" height="360" rx="20"/></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="1200" height="360" fill="url(#sky)"/>
    <g class="stars" fill="#fff">${stars}</g>
    <path d="M0 360 V326 Q300 292 600 318 T1200 300 V360 Z" fill="#2a1250"/>
    <path d="M704 360 C752 220 872 92 1090 78" fill="none" stroke="url(#trail)" stroke-width="5" stroke-linecap="round"/>
    ${waypoints}
    <g transform="translate(1104 77) rotate(86)">
      <path class="flame" d="M-8 24 Q0 58 8 24 Z" fill="#ffd166"/>
      <path d="M-12 8 L-24 26 L-12 24 Z M12 8 L24 26 L12 24 Z" fill="#ff5d8f"/>
      <path d="M0 -44 C13 -28 13 -8 12 24 H-12 C-13 -8 -13 -28 0 -44 Z" fill="#fff"/>
      <circle cy="-12" r="5" fill="#35207a"/>
    </g>
    <g ${FONT} fill="#fff">
      <text x="64" y="146" font-size="80" font-weight="800" letter-spacing="-1.5">${escapeXml(name)}</text>
      ${lines.map((line, i) => `<text x="68" y="${202 + i * 42}" font-size="30" font-weight="500">${escapeXml(line)}</text>`).join("\n      ")}
    </g>
  </g>
</svg>
`;
}
