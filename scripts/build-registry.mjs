// Builds the dither-kit-svelte shadcn-svelte registry - one item per chart,
// plus a shared `core` engine they all depend on.
//
//   npm run registry:build   (or: node scripts/build-registry.mjs)
//
// Emits from the sources in src/lib/registry/dither-kit/:
//   • static/r/<item>.json - registry items with content inlined, served by
//     the SvelteKit site at /r/<item>.json. Consumers install with
//       npx shadcn-svelte@latest add https://<your-host>/r/area-chart.json
//     or register the namespace once in components.json:
//       "registries": { "@dither-kit": "https://<your-host>/r/{name}.json" }
//   • static/r/registry.json - the registry index.
//
// Svelte 5 port of dither-kit (github.com/Boring-Software-Inc/dither-kit),
// which is heavily inspired by Evil Charts (https://evilcharts.com).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const SRC = join(ROOT, "src/lib/registry/dither-kit")
const OUT = join(ROOT, "static/r")

// Where files land in a consumer's project: the CLI resolves `target`
// relative to its components alias dir (src/lib/components by default), so
// every item shares one dither-kit/ folder and relative imports line up.
const TARGET_DIR = "dither-kit"
const SRC_DIR = "src/lib/registry/dither-kit"
// Override with REGISTRY_ORIGIN for local install testing.
const HOMEPAGE =
  process.env.REGISTRY_ORIGIN || "https://dither-kit-svelte.jimmyverburgt.com"
// Cross-item deps use absolute self-referencing URLs so a bare
// `add <url>` install stays zero-config (no namespace setup needed).
const NS = `${HOMEPAGE}/r`
const dep = (item) => `${NS}/${item}.json`
const AUTHOR = "Jimmy Verburgt"

// Shared npm deps live on `core`; chart items inherit them via
// registryDependencies. No animation library - the tooltip uses svelte/motion.
const CORE_DEPS = ["d3-scale", "d3-shape", "clsx", "tailwind-merge"]
const CORE_DEV_DEPS = ["@types/d3-scale", "@types/d3-shape"]

// The engine every chart shares: contexts, scales, dither painter, the layer
// passes, the two canvas-agnostic shells, and the cross-family chrome
// (legend/tooltip/grid/axes/dots).
const CORE_FILES = [
  "lib.ts",
  "palette.ts",
  "scales.ts",
  "polar.ts",
  "dither-paint.ts",
  "chart-dimensions.svelte.ts",
  "layer-context.ts",
  "layer-pass.svelte",
  "chart-context.svelte.ts",
  "common-context.ts",
  "series-context.ts",
  "polar-context.svelte.ts",
  "cartesian-root.svelte",
  "polar-root.svelte",
  "grid.svelte",
  "x-axis.svelte",
  "y-axis.svelte",
  "dot.svelte",
  "active-dot.svelte",
  "legend.svelte",
  "tooltip.svelte",
]

const ITEMS = [
  {
    name: "core",
    title: "Dither Kit - Core",
    description:
      "Shared engine for Dither Kit: runes contexts, d3 scales, the ordered-dither canvas painter, the canvas-agnostic chart shells, and the legend/tooltip/grid/axes/dot chrome. Installed automatically by every chart.",
    files: CORE_FILES,
    registryDependencies: [],
    dependencies: CORE_DEPS,
    devDependencies: CORE_DEV_DEPS,
  },
  {
    name: "area-chart",
    title: "Dither Area & Line Chart",
    description:
      "Composable dithered area + line charts - children-as-config API with the ordered-dither fill, winking sparkles, a gliding scrub tooltip, selection, and colour bloom. Includes Sparkline. Inspired by Evil Charts (evilcharts.com).",
    files: [
      "area-chart.svelte",
      "line-chart.svelte",
      "cartesian-loop.ts",
      "cartesian-canvas.svelte",
      "cartesian-series.svelte",
      "area.svelte",
      "line.svelte",
      "sparkline.svelte",
    ],
    registryDependencies: [dep("core")],
    dependencies: [],
    devDependencies: [],
  },
  {
    name: "bar-chart",
    title: "Dither Bar Chart",
    description:
      "Composable dithered bar chart - grouped or stacked, with a staggered grow-in wave, the ordered-dither fill, scrub tooltip, selection, and colour bloom. Inspired by Evil Charts (evilcharts.com).",
    files: ["bar-chart.svelte", "bar-loop.ts", "bar-canvas.svelte", "bar.svelte"],
    registryDependencies: [dep("core")],
    dependencies: [],
    devDependencies: [],
  },
  {
    name: "pie-chart",
    title: "Dither Pie / Donut Chart",
    description:
      "Composable dithered pie / donut chart - per-pixel radial dither, clockwise sweep-in, slice hover-pop, and colour bloom. Inspired by Evil Charts (evilcharts.com).",
    files: ["pie-chart.svelte", "pie-loop.ts", "pie-canvas.svelte", "pie.svelte"],
    registryDependencies: [dep("core")],
    dependencies: [],
    devDependencies: [],
  },
  {
    name: "radar-chart",
    title: "Dither Radar Chart",
    description:
      "Composable dithered radar chart - polygon-membership dither, scale-in entrance, vertex markers, the dither frame, and colour bloom. Inspired by Evil Charts (evilcharts.com).",
    files: [
      "radar-chart.svelte",
      "radar-loop.ts",
      "radar-canvas.svelte",
      "radar.svelte",
      "radar-frame.svelte",
    ],
    registryDependencies: [dep("core")],
    dependencies: [],
    devDependencies: [],
  },
  {
    name: "avatar",
    title: "Dither Avatar",
    description:
      "Generative dithered avatars - a mirrored 8×8 pixel glyph derived deterministically from a name, ~1.5 trillion combinations. Standalone: no chart engine.",
    files: ["avatar.svelte", "pixel.ts", "palette.ts", "lib.ts"],
    registryDependencies: [],
    dependencies: ["clsx", "tailwind-merge"],
    devDependencies: [],
  },
  {
    name: "button",
    title: "Dither Button",
    description:
      "Dithered native buttons - the charts' ordered-dither fill on a low-res canvas, easing denser on hover and press. Standalone: no chart engine.",
    files: ["button.svelte", "pixel.ts", "palette.ts", "lib.ts"],
    registryDependencies: [],
    dependencies: ["clsx", "tailwind-merge"],
    devDependencies: [],
  },
  {
    name: "gradient",
    title: "Dither Gradient",
    description:
      "Dithered background washes - the ordered-dither texture as a static gradient that fills its nearest positioned ancestor. Standalone: no chart engine.",
    files: ["gradient.svelte", "pixel.ts", "palette.ts", "lib.ts"],
    registryDependencies: [],
    dependencies: ["clsx", "tailwind-merge"],
    devDependencies: [],
  },
  {
    name: "dither-kit",
    title: "Dither Kit - Everything",
    description:
      "All of Dither Kit: area, line, bar, pie, and radar dithered charts on one tiny canvas engine, plus the avatar/button/gradient extras. Inspired by Evil Charts (evilcharts.com).",
    // The barrel only ships here - it re-exports everything, so it is only
    // valid when everything is installed.
    files: ["index.ts"],
    registryDependencies: [
      dep("area-chart"),
      dep("bar-chart"),
      dep("pie-chart"),
      dep("radar-chart"),
      dep("avatar"),
      dep("button"),
      dep("gradient"),
    ],
    dependencies: [],
    devDependencies: [],
  },
]

mkdirSync(OUT, { recursive: true })

function fileEntry(name) {
  return {
    path: `${SRC_DIR}/${name}`,
    type: "registry:component",
    target: `${TARGET_DIR}/${name}`,
    content: readFileSync(join(SRC, name), "utf8"),
  }
}

// Per-item files with content inlined (host-agnostic namespace registry).
for (const it of ITEMS) {
  const json = {
    $schema: "https://shadcn-svelte.com/schema/registry-item.json",
    name: it.name,
    type: "registry:component",
    title: it.title,
    description: it.description,
    author: AUTHOR,
    dependencies: it.dependencies,
    devDependencies: it.devDependencies,
    registryDependencies: it.registryDependencies,
    files: it.files.map(fileEntry),
  }
  writeFileSync(
    join(OUT, `${it.name}.json`),
    `${JSON.stringify(json, null, 2)}\n`
  )
}

const index = {
  $schema: "https://shadcn-svelte.com/schema/registry.json",
  name: "dither-kit",
  homepage: HOMEPAGE,
  items: ITEMS.map((it) => ({
    name: it.name,
    type: "registry:component",
    title: it.title,
    description: it.description,
    dependencies: it.dependencies,
    registryDependencies: it.registryDependencies,
    files: it.files.map((name) => ({
      path: `${SRC_DIR}/${name}`,
      type: "registry:component",
      target: `${TARGET_DIR}/${name}`,
    })),
  })),
}
writeFileSync(join(OUT, "registry.json"), `${JSON.stringify(index, null, 2)}\n`)

const total = ITEMS.reduce((n, it) => n + it.files.length, 0)
console.log(
  `registry: wrote ${ITEMS.length} items (${total} file refs) → static/r/{${ITEMS.map((i) => i.name).join(",")}}.json + static/r/registry.json`
)
