#!/usr/bin/env node
// Standalone .svg export of the AppExplorer Mall floor plan (same data as gen-mall-plan-v3.js).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "appexplorer-mall-plan.svg",
);

const SECTIONS = {
  a: { letter: "A", name: "Platform", color: "#2e9e92" },
  b: { letter: "B", name: "Services", color: "#4f81ad" },
  c: { letter: "C", name: "Interface", color: "#8bb15a" },
  d: { letter: "D", name: "Tool Works", color: "#e07038" },
  e: { letter: "E", name: "Operations", color: "#e8b83e" },
};

const shapes = [
  {
    id: "store-a1",
    sec: "a",
    code: "A1",
    name: "Graph Core",
    sys: 1,
    geom: { t: "rect", x: 54, y: 54, w: 180, h: 110 },
    lab: [144, 116],
  },
  {
    id: "store-a2",
    sec: "a",
    code: "A2",
    name: "Map Documents",
    sys: 1,
    geom: { t: "poly", pts: "54,178 240,178 108,336 54,336" },
    lab: [134, 264],
  },
  {
    id: "store-b1",
    sec: "b",
    code: "B1",
    name: "Map Server",
    sys: 1,
    geom: { t: "poly", pts: "459,55 486,55 486,135 379,135" },
    lab: [442, 102],
  },
  {
    id: "store-b2",
    sec: "b",
    code: "B2",
    name: "Symbol Readers",
    sys: 1,
    geom: { t: "poly", pts: "365,149 486,149 486,245 269,245" },
    lab: [403, 204],
  },
  {
    id: "store-b3",
    sec: "b",
    code: "B3",
    name: "Editor Bridge",
    sys: 1,
    geom: { t: "poly", pts: "255,259 486,259 486,336 178,336" },
    lab: [360, 305],
  },
  {
    id: "store-c1",
    sec: "c",
    code: "C1",
    name: "Whiteboard Editor",
    sys: 1,
    geom: { t: "rect", x: 574, y: 54, w: 200, h: 130 },
    lab: [674, 124],
  },
  {
    id: "store-c2",
    sec: "c",
    code: "C2",
    name: "Directory & Drill",
    sys: 1,
    geom: { t: "rect", x: 788, y: 54, w: 258, h: 80 },
    lab: [917, 100],
  },
  {
    id: "store-c3",
    sec: "c",
    code: "C3",
    name: "Read-Only View",
    sys: 1,
    geom: { t: "rect", x: 788, y: 148, w: 130, h: 130 },
    lab: [853, 218],
  },
  {
    id: "store-c4",
    sec: "c",
    code: "C4",
    geom: { t: "rect", x: 932, y: 148, w: 114, h: 60 },
    lab: [989, 185],
  },
  {
    id: "store-c5",
    sec: "c",
    code: "C5",
    geom: { t: "rect", x: 932, y: 222, w: 114, h: 56 },
    lab: [989, 257],
  },
  {
    id: "store-c6",
    sec: "c",
    code: "C6",
    geom: { t: "rect", x: 574, y: 198, w: 90, h: 138 },
    lab: [619, 274],
  },
  {
    id: "store-c7",
    sec: "c",
    code: "C7",
    geom: { t: "rect", x: 678, y: 198, w: 96, h: 64 },
    lab: [726, 237],
  },
  {
    id: "store-c8",
    sec: "c",
    code: "C8",
    geom: { t: "circle", cx: 726, cy: 306, r: 30 },
    lab: [726, 313],
  },
  {
    id: "store-c9",
    sec: "c",
    code: "C9",
    geom: { t: "rect", x: 788, y: 292, w: 258, h: 44 },
    lab: [917, 321],
  },
  {
    id: "store-d1",
    sec: "d",
    code: "D1",
    name: "Tool Counter",
    sys: 1,
    geom: { t: "rect", x: 54, y: 414, w: 180, h: 120 },
    lab: [144, 481],
  },
  {
    id: "store-d2",
    sec: "d",
    code: "D2",
    name: "Robot Desk",
    sys: 1,
    geom: { t: "rect", x: 248, y: 414, w: 238, h: 90 },
    lab: [367, 466],
  },
  {
    id: "store-d3",
    sec: "d",
    code: "D3",
    geom: { t: "rect", x: 248, y: 518, w: 120, h: 90 },
    lab: [308, 570],
  },
  {
    id: "store-d4",
    sec: "d",
    code: "D4",
    geom: { t: "rect", x: 382, y: 518, w: 104, h: 90 },
    lab: [434, 570],
  },
  {
    id: "store-d5",
    sec: "d",
    code: "D5",
    geom: { t: "rect", x: 54, y: 548, w: 90, h: 46 },
    lab: [99, 578],
  },
  {
    id: "store-d6",
    sec: "d",
    code: "D6",
    geom: { t: "rect", x: 188, y: 622, w: 100, h: 90 },
    lab: [238, 674],
  },
  {
    id: "store-d7",
    sec: "d",
    code: "D7",
    geom: { t: "rect", x: 302, y: 622, w: 184, h: 90 },
    lab: [394, 674],
  },
  {
    id: "store-d8",
    sec: "d",
    code: "D8",
    geom: { t: "poly", pts: "244,776 486,776 486,866 334,866" },
    lab: [395, 828],
  },
  {
    id: "store-e1",
    sec: "e",
    code: "E1",
    name: "Front Gate",
    sys: 1,
    geom: { t: "rect", x: 574, y: 414, w: 180, h: 120 },
    lab: [664, 481],
  },
  {
    id: "store-e2",
    sec: "e",
    code: "E2",
    name: "Loading Dock",
    sys: 1,
    geom: { t: "rect", x: 768, y: 414, w: 140, h: 120 },
    lab: [838, 481],
  },
  {
    id: "store-e3",
    sec: "e",
    code: "E3",
    geom: { t: "poly", pts: "922,414 1046,414 1046,452 960,494 922,494" },
    lab: [975, 462],
  },
  {
    id: "store-e4",
    sec: "e",
    code: "E4",
    geom: { t: "rect", x: 574, y: 548, w: 140, h: 120 },
    lab: [644, 615],
  },
  {
    id: "store-e5",
    sec: "e",
    code: "E5",
    geom: { t: "rect", x: 728, y: 548, w: 120, h: 100 },
    lab: [788, 605],
  },
  {
    id: "store-e6",
    sec: "e",
    code: "E6",
    geom: { t: "rect", x: 574, y: 682, w: 120, h: 120 },
    lab: [634, 749],
  },
  {
    id: "store-e7",
    sec: "e",
    code: "E7",
    geom: { t: "poly", pts: "574,816 606,816 630,866 574,866" },
    lab: [598, 848],
  },
  {
    id: "store-e8",
    sec: "e",
    code: "E8",
    geom: { t: "poly", pts: "728,662 828,662 740,752 728,752" },
    lab: [770, 714],
  },
];

const vacant = [
  { id: "expansion-west", geom: { t: "poly", pts: "54,698 210,866 54,866" } },
  {
    id: "expansion-east",
    geom: { t: "poly", pts: "752,866 1046,572 1046,866" },
  },
];

function geomEl(g, cls, fill) {
  const f = fill ? ` fill="${fill}"` : "";
  if (g.t === "rect")
    return `<rect class="${cls}"${f} x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}"/>`;
  if (g.t === "poly") return `<polygon class="${cls}"${f} points="${g.pts}"/>`;
  return `<circle class="${cls}"${f} cx="${g.cx}" cy="${g.cy}" r="${g.r}"/>`;
}

function shapeEl(s) {
  const color = SECTIONS[s.sec].color;
  const labelCls = s.sys ? "store-code" : "shop-num";
  return `    <g id="${s.id}" class="${s.sys ? "store" : "shop"}" data-letter="${s.code}" data-name="${(s.name ?? "Shop " + s.code).replace(/&/g, "and")}">
      ${geomEl(s.geom, "shape", color)}
      <text class="${labelCls}" x="${s.lab[0]}" y="${s.lab[1]}" text-anchor="middle">${s.code}</text>
    </g>`;
}
const shapesSvg =
  shapes.map(shapeEl).join("\n") +
  "\n\n" +
  vacant
    .map(
      (v) =>
        `    <g id="${v.id}" class="expansion" data-name="Vacant parcel">\n      ${geomEl(v.geom, "shape")}\n    </g>`,
    )
    .join("\n");

const legendCols = [
  ["a", ["a1", "a2"]],
  ["b", ["b1", "b2", "b3"]],
  ["c", ["c1", "c2", "c3"]],
  ["d", ["d1", "d2"]],
  ["e", ["e1", "e2"]],
];
const colX = [40, 245, 450, 670, 860];
const byId = Object.fromEntries(shapes.map((s) => [s.id, s]));
let legendSvg = "";
legendCols.forEach(([sec, ids], ci) => {
  const x = colX[ci];
  const z = SECTIONS[sec];
  legendSvg += `    <text class="legend-zone" x="${x}" y="954" fill="${z.color}">${z.letter} · ${z.name.toUpperCase()}</text>\n`;
  ids.forEach((id, i) => {
    const s = byId[`store-${id}`];
    const y = 978 + i * 30;
    legendSvg += `    <g id="leg-${id}" class="legend-item" data-target="store-${id}" data-letter="${s.code}" data-name="${s.name.replace(/&/g, "&amp;")}">
      <rect class="chip" x="${x}" y="${y - 12}" width="34" height="19" rx="4" fill="${z.color}"/>
      <text class="chip-letter" x="${x + 17}" y="${y + 2}" text-anchor="middle">${s.code}</text>
      <text class="item-name" x="${x + 44}" y="${y + 2}">${s.name.replace(/&/g, "&amp;")}</text>
    </g>\n`;
  });
});

let crossCss = "";
shapes
  .filter((s) => s.sys)
  .forEach((s) => {
    const sid = s.id,
      lid = `leg-${s.id.replace("store-", "")}`;
    crossCss += `  #${sid}:hover .shape, :root:has(#${lid}:hover) #${sid} .shape { filter: brightness(.8); stroke: #3a3226; stroke-width: 3; }\n`;
    crossCss += `  :root:has(#${sid}:hover) #${lid} .chip { stroke: #3a3226; stroke-width: 2.5; }\n`;
    crossCss += `  :root:has(#${sid}:hover) #${lid} .item-name { font-weight: 700; }\n`;
  });

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1138" width="1100" height="1138" role="img" aria-label="AppExplorer Mall floor plan, sections carved by hallways">
  <title>AppExplorer Mall — Floor Plan</title>
  <style>
    .plan-base { fill: #f6f1e6; }
    .plaza { fill: #e2dbc9; stroke: #c9bfa8; stroke-width: 1.5; }
    .plan-title { font-size: 30px; font-weight: 700; fill: #3a3226; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .plan-sub { font-size: 16px; fill: #8a7f6a; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .chev { stroke: #8a7f6a; stroke-width: 2.5; fill: none; opacity: .8; }
    .store .shape, .shop .shape { cursor: pointer; transition: filter .12s; }
    .store-code { font-size: 19px; font-weight: 700; fill: #ffffff; pointer-events: none; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .shop-num { font-size: 12px; font-weight: 600; fill: rgba(255,255,255,.92); pointer-events: none; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .expansion .shape { fill: #e3ddce; stroke: #a89d85; stroke-width: 2; stroke-dasharray: 8 6; cursor: pointer; }
    .entrance-label { font-size: 17px; font-weight: 600; fill: #6d6350; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .kiosk-dot { fill: #b3552e; }
    .legend-zone { font-size: 15px; font-weight: 700; letter-spacing: 1.5px; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .chip { transition: stroke .12s; }
    .chip-letter { font-size: 10.5px; font-weight: 700; fill: #ffffff; pointer-events: none; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .item-name { font-size: 17px; fill: #3a3226; pointer-events: none; font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
    .legend-item { cursor: pointer; }
${crossCss}  </style>
  <text class="plan-title" x="40" y="44">AppExplorer Mall</text>
  <text class="plan-sub" x="40" y="72">Sections A–E, carved by hallways · stores numbered within their section</text>
  <g transform="translate(0,88)">
  <rect class="plan-base" x="0" y="0" width="1100" height="1050" rx="14"/>

${shapesSvg}

  <!-- Hallway network: horizontal cross hall (y 350–400), main north–south hall (x 500–560),
       and three 45° diagonal halls trimming the top-left, bottom-left and bottom-right corners. -->

  <!-- Plaza at the main crossing -->
  <circle class="plaza" cx="530" cy="375" r="20"/>

  <path class="chev" d="M518,194 L530,206 L542,194 M518,180 L530,192 L542,180"/>
  <path class="chev" d="M294,363 L306,375 L294,387 M308,363 L320,375 L308,387"/>
  <path class="chev" d="M786,363 L774,375 L786,387 M772,363 L760,375 L772,387"/>
  <path class="chev" d="M518,644 L530,656 L542,644 M518,630 L530,642 L542,630"/>

  <!-- Main entrance with kiosk -->
  <circle class="kiosk-dot" cx="428" cy="904" r="5"/>
  <text class="entrance-label" x="443" y="909">MAIN ENTRANCE · KIOSK</text>

  <!-- Legend: sections A–E -->
${legendSvg}  </g>
</svg>
`;

fs.writeFileSync(OUT, svg);
console.log("written", OUT, svg.length);
