import type {
  AreaVariant,
  BloomInput,
  ChartConfig,
} from "$lib/registry/dither-kit"

/** Everything the docs page renders from: install commands, demo data, the
 * tweak model, and the live code snippets. */

export const REPO = "jimmyverburgt/dither-kit-svelte"

// Update this to the deployed site origin (the site serves its own registry
// from /r, so a Cloudflare Pages subdomain works as-is).
export const REGISTRY_BASE = "https://dither-kit-svelte.pages.dev/r"
export const regItem = (item: string): string => `${REGISTRY_BASE}/${item}.json`
export const REGISTRY_URL = `${REGISTRY_BASE}/{name}.json`

/* ------------------------------------------------------- package manager */

export const PMS = ["npm", "pnpm", "yarn", "bun"] as const
export type Pm = (typeof PMS)[number]

const PM_RUNNER: Record<Pm, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
}

export const addCmd = (pm: Pm, item: string): string =>
  `${PM_RUNNER[pm]} shadcn-svelte@latest add ${item}`

/** Paste-into-your-AI setup prompt: install command, the non-obvious API
 * shape, and one worked example. */
export const SETUP_PROMPT = `Set up dither-kit-svelte (composable dithered charts for shadcn-svelte) in this Svelte 5 project.

Install with the shadcn-svelte CLI (this also pulls the shared \`core\` engine and its deps like d3-scale and d3-shape):
  npx shadcn-svelte@latest add ${regItem("area-chart")}

Files land in src/lib/components/dither-kit/. The API is children-as-config: a data array plus a config object that maps each series to a label and colour:

  <script lang="ts">
    import AreaChart from "$lib/components/dither-kit/area-chart.svelte"
    import Area from "$lib/components/dither-kit/area.svelte"
    import XAxis from "$lib/components/dither-kit/x-axis.svelte"
    import YAxis from "$lib/components/dither-kit/y-axis.svelte"
    import Legend from "$lib/components/dither-kit/legend.svelte"
    import Tooltip from "$lib/components/dither-kit/tooltip.svelte"

    const data = [{ month: "Jan", desktop: 186 }, { month: "Feb", desktop: 240 }]
    const config = { desktop: { label: "Desktop", color: "blue" } }
  </script>

  <AreaChart {data} {config} bloom="aura">
    <XAxis dataKey="month" />
    <YAxis />
    <Legend isClickable />
    <Tooltip labelKey="month" />
    <Area dataKey="desktop" variant="gradient" />
  </AreaChart>

Other charts install the same way: bar-chart, pie-chart, radar-chart (or ${regItem("dither-kit")} for all of them, which adds an index.ts barrel so you can import everything from "$lib/components/dither-kit").
- variant: gradient | dotted | hatched | solid
- color: green blue purple pink orange red grey
- bloom: off | low | high | aura

Three standalone extras (no chart engine, tiny installs):
- avatar: generative mirrored pixel avatars, <DitherAvatar name="dan" /> (optional hue={0-360})
- button: dithered native buttons, <DitherButton color="blue" variant="gradient">label</DitherButton>
- gradient: dithered background washes, <DitherGradient from="purple" direction="up" /> inside a relative container

Add one chart where it fits what I'm building. Keep it minimal and don't scaffold a new page or demo unless I ask.`

/** One replay counter per showcase so a replay never re-runs its neighbours. */
export type Replays = {
  hero: number
  area: number
  bar: number
  line: number
  pie: number
  radar: number
}
export type ReplayKey = keyof Replays

/* ------------------------------------------------------------------ data */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]
export const series = MONTHS.map((month, i) => ({
  month,
  desktop: Math.round(120 + 90 * Math.sin(i * 0.7) + i * 14),
  mobile: Math.round(70 + 50 * Math.cos(i * 0.5) + i * 8),
}))
export const config: ChartConfig = {
  desktop: { label: "Desktop", color: "blue" },
  mobile: { label: "Mobile", color: "purple" },
}
export const pieData = [
  { browser: "chrome", visitors: 275 },
  { browser: "safari", visitors: 200 },
  { browser: "firefox", visitors: 187 },
  { browser: "edge", visitors: 120 },
  { browser: "other", visitors: 90 },
]
export const pieConfig: ChartConfig = {
  chrome: { label: "Chrome", color: "blue" },
  safari: { label: "Safari", color: "green" },
  firefox: { label: "Firefox", color: "orange" },
  edge: { label: "Edge", color: "purple" },
  other: { label: "Other", color: "grey" },
}
export const radarData = [
  { skill: "Speed", desktop: 186, mobile: 120 },
  { skill: "Power", desktop: 205, mobile: 98 },
  { skill: "Range", desktop: 137, mobile: 160 },
  { skill: "Defense", desktop: 173, mobile: 125 },
  { skill: "Magic", desktop: 160, mobile: 190 },
  { skill: "Luck", desktop: 144, mobile: 110 },
]

/* ---------------------------------------------------------- live tweaks */

export const VARIANTS: AreaVariant[] = [
  "gradient",
  "dotted",
  "hatched",
  "solid",
]
export const BLOOM_PRESETS = ["off", "low", "high", "aura", "custom"] as const
export type BloomPreset = (typeof BLOOM_PRESETS)[number]

export type Tweaks = {
  bloomPreset: BloomPreset
  blur: number
  brightness: number
  opacity: number
  saturate: number
  primaryVariant: AreaVariant
  secondaryVariant: AreaVariant
  stacked: boolean
  donutRadius: number // 0 = full pie
  duration: number // entrance ms
}

export function bloomOf(t: Tweaks): BloomInput {
  return t.bloomPreset === "custom"
    ? {
        blur: t.blur,
        brightness: t.brightness,
        opacity: t.opacity,
        saturate: t.saturate,
      }
    : t.bloomPreset
}

/* ------------------------------------------------------------- snippets */

function bloomAttr(t: Tweaks): string {
  if (t.bloomPreset === "custom") {
    return ` bloom={{ blur: ${t.blur}, brightness: ${t.brightness}, opacity: ${t.opacity}, saturate: ${t.saturate} }}`
  }
  return t.bloomPreset === "off" ? "" : ` bloom="${t.bloomPreset}"`
}

const stackAttr = (t: Tweaks): string =>
  t.stacked ? ' stackType="stacked"' : ""

const durationAttr = (t: Tweaks): string =>
  t.duration === 900 ? "" : ` animationDuration={${t.duration}}`

export const areaCode = (t: Tweaks): string =>
  `<AreaChart {data} {config}${stackAttr(t)}${bloomAttr(t)}${durationAttr(t)}>
  <XAxis dataKey="month" />
  <YAxis />
  <Legend isClickable />
  <Tooltip labelKey="month" />
  <Area dataKey="desktop" variant="${t.primaryVariant}" />
  <Area dataKey="mobile" variant="${t.secondaryVariant}" />
</AreaChart>`

export const barCode = (t: Tweaks): string =>
  `<BarChart {data} {config}${stackAttr(t)}${bloomAttr(t)}${durationAttr(t)}>
  <XAxis dataKey="month" />
  <YAxis />
  <Legend isClickable />
  <Tooltip labelKey="month" />
  <Bar dataKey="desktop" variant="${t.primaryVariant}" />
  <Bar dataKey="mobile" variant="${t.secondaryVariant}" />
</BarChart>`

export const lineCode = (t: Tweaks): string =>
  `<!-- LineChart ships in the area-chart item (line = area + glow) -->
<LineChart {data} {config}${bloomAttr(t)}${durationAttr(t)}>
  <XAxis dataKey="month" />
  <YAxis />
  <Legend isClickable />
  <Tooltip labelKey="month" />
  <Line dataKey="desktop" />
  <Line dataKey="mobile" strokeVariant="dashed" />
</LineChart>`

export const pieCode = (t: Tweaks): string =>
  `<PieChart {data} {config}
  dataKey="visitors" nameKey="browser"${
    t.donutRadius > 0 ? ` innerRadius={${t.donutRadius}}` : ""
  }${bloomAttr(t)}${durationAttr(t)}>
  <Legend isClickable align="center" />
  <Tooltip />
  <Pie variant="${t.primaryVariant}" />
</PieChart>`

export const radarCode = (t: Tweaks): string =>
  `<RadarChart {data} {config} nameKey="skill"${bloomAttr(t)}${durationAttr(t)}>
  <Legend isClickable align="center" />
  <Tooltip />
  <Radar dataKey="desktop" variant="${t.primaryVariant}" />
  <Radar dataKey="mobile" variant="${t.secondaryVariant}" />
</RadarChart>`

export type AvatarTweaks = {
  name: string
  hue: number | null // null = derived from the name
}

export const avatarCode = (t: AvatarTweaks): string =>
  `<!-- deterministic: same name, same avatar, ~1.5T combinations -->
<DitherAvatar name="${t.name}"${t.hue !== null ? ` hue={${t.hue}}` : ""} size={96} />

<!-- a team row: mirror axis and hue fall out of each name -->
{#each members as m}
  <DitherAvatar name={m} class="size-10" />
{/each}`

export type ButtonTweaks = {
  color: string
  variant: string
  bloom: boolean
}

export const buttonCode = (t: ButtonTweaks): string =>
  `<!-- a native <button>, all button props pass through -->
<DitherButton color="${t.color}"${
    t.variant === "gradient" ? "" : ` variant="${t.variant}"`
  }${t.bloom ? ` bloom="aura"` : ""} onclick={save}>
  save changes
</DitherButton>`

export type GradientTweaks = {
  from: string
  to: string | null // null = transparent
  direction: "up" | "down" | "left" | "right"
}

export const gradientCode = (t: GradientTweaks): string =>
  `<!-- fills its nearest relative ancestor -->
<footer class="relative">
  <DitherGradient from="${t.from}"${t.to ? ` to="${t.to}"` : ""}${
    t.direction === "up" ? "" : ` direction="${t.direction}"`
  } />
  <p class="relative">footer content</p>
</footer>`

export const PROPS: [string, string][] = [
  ["variant", '"gradient" | "dotted" | "hatched" | "solid"'],
  [
    "bloom",
    '"off" | "low" | "high" | "aura" | { blur, brightness, opacity, saturate }',
  ],
  ["stackType", '"default" | "stacked" | "percent"'],
  ["colors", "green blue purple pink orange red grey"],
  ["animate", "animationDuration + replayToken for entrance and replay"],
  ["interactive", "false = decorative spark, no crosshair or tooltip"],
]

export const SPARKLINE_CODE = `<!-- tiny decorative spark, no axes, no tooltip -->
<Sparkline data={[3, 7, 5, 9, 8, 12]} color="green" bloom="aura" />`
