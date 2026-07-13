# Dither Kit - Svelte

Composable, **dithered** charts for [shadcn-svelte](https://shadcn-svelte.com) - area, line, bar, pie & radar rendered on a tiny ordered-dither canvas engine. A full-parity **Svelte 5 (runes)** port of [dither-kit](https://github.com/Boring-Software-Inc/dither-kit) for React, which is itself heavily inspired by [Evil Charts](https://evilcharts.com).

Recharts-style children-as-config API, entrance animations, a gliding scrub tooltip, selection, winking sparkles, and colour bloom - all preserved.

## Install

Serve this repo's registry (any static host - the SvelteKit demo site serves it at `/r`), then register the namespace once in your project's `components.json`:

```json
{
  "registries": {
    "@dither-kit": "https://dither-kit-svelte.jimmyverburgt.com/r/{name}.json"
  }
}
```

…and add only the charts you want. Each chart pulls the shared `core` engine (and its deps `d3-scale`, `d3-shape`, `clsx`, `tailwind-merge`) automatically:

```bash
npx shadcn-svelte@latest add @dither-kit/area-chart    # area + line (+ Sparkline)
npx shadcn-svelte@latest add @dither-kit/bar-chart
npx shadcn-svelte@latest add @dither-kit/pie-chart
npx shadcn-svelte@latest add @dither-kit/radar-chart
npx shadcn-svelte@latest add @dither-kit/dither-kit    # everything at once
```

No namespace config? Use the raw URL instead: `npx shadcn-svelte@latest add https://dither-kit-svelte.jimmyverburgt.com/r/area-chart.json`.

Files land in `src/lib/components/dither-kit/`. Then:

```svelte
<script lang="ts">
  import {
    AreaChart, Area, XAxis, YAxis, Legend, Tooltip,
    type ChartConfig,
  } from "$lib/components/dither-kit"

  const data = [{ month: "Jan", desktop: 186 }, { month: "Feb", desktop: 240 }]
  const config: ChartConfig = { desktop: { label: "Desktop", color: "blue" } }
</script>

<AreaChart {data} {config} bloom="aura">
  <XAxis dataKey="month" />
  <YAxis />
  <Legend isClickable />
  <Tooltip labelKey="month" />
  <Area dataKey="desktop" variant="gradient" />
</AreaChart>
```

- `variant`: `gradient` | `dotted` | `hatched` | `solid`
- `bloom`: `off` | `low` | `high` | `aura`
- Colors: `green` `blue` `purple` `pink` `orange` `red` `grey`

It relies on the standard shadcn theme tokens (`--popover`, `--border`, `--muted-foreground`, …) for the axes/legend/tooltip chrome.

## Parity notes vs the React version

The user-facing API is identical, with the usual Svelte conventions:

- `class` instead of `className`; event callbacks keep their names (`onSelectionChange`, `onHoverChange`) as plain callback props.
- The pure-TS engine (`dither-paint`, `scales`, `polar`, `palette`) and the rAF paint loops are byte-for-byte the React code; React contexts became runes state classes (`chart-context.svelte.ts`, `polar-context.svelte.ts`).
- The `motion` dependency is gone - the tooltip glides with `svelte/motion`'s `Spring` and fades with `transition:fade`.
- **Layer passes**: React sorts children into back/svg/dom layers by a static `chartLayer` property; snippets can't be introspected, so the roots render `children` once per layer and each part self-selects its pass via context. Consequence: raw SVG elements placed directly inside a chart root would render in every pass - wrap custom chrome in a component that calls `getChartLayer()` (see `layer-context.ts`) and gates on its layer, like `grid.svelte` does.

## Repo layout

- `src/lib/registry/dither-kit/` - the component sources (source of truth).
- `src/routes/+page.svelte` - live demo of every chart family.
- `scripts/build-registry.mjs` - regenerates `static/r/*.json` (`npm run registry:build`).

## Credits

The docs page's pixel display font is [Geist Pixel](https://vercel.com/font) by Vercel (OFL, Square variant), self-hosted in `static/fonts/`.

## Dev

```bash
npm run dev              # demo site
npm test                 # vitest (engine + mount smoke tests)
npm run check            # svelte-check
npm run build            # prerendered static site (serves the registry too)
npm run registry:build   # rebuild static/r/*.json from the sources
```
