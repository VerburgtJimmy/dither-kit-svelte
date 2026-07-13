<script lang="ts">
  import {
    ActiveDot,
    Area,
    AreaChart,
    type BloomInput,
    Legend,
    Tooltip,
    XAxis,
    YAxis,
  } from "$lib/registry/dither-kit"
  import { config, series, type Tweaks } from "../content"
  import Icon from "../ui/icon.svelte"
  import ReplayButton from "../ui/replay-button.svelte"

  let {
    light,
    onToggleTheme,
    tweaks,
    bloom,
    replayToken,
    onReplay,
  }: {
    light: boolean
    onToggleTheme: () => void
    tweaks: Tweaks
    bloom: BloomInput
    replayToken: number
    onReplay: () => void
  } = $props()
</script>

<header class="flex flex-col gap-8">
  <div class="flex items-start justify-between gap-4">
    <div class="flex flex-col gap-1.5">
      <h1 class="font-pixel text-4xl text-foreground sm:text-5xl">
        dither-kit-<span class="text-[#ff3e00]">svelte</span>
      </h1>
      <p class="font-mono text-xs text-muted-foreground">
        five chart types, generative avatars, buttons, and gradient washes on
        one tiny canvas engine, for Svelte 5
      </p>
    </div>
    <button
      type="button"
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      onclick={onToggleTheme}
      class="rounded-md border p-2 text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
    >
      <Icon name={light ? "moon" : "sun"} class="size-4" />
    </button>
  </div>

  <p class="max-w-2xl leading-relaxed text-balance text-muted-foreground">
    Composable, <span class="text-foreground">dithered</span> charts with a
    children-as-config API. Ordered-dither fills that hold up in light and
    dark, entrance animations, a gliding scrub tooltip, selection, winking
    sparkles, and colour bloom.
  </p>

  <div class="flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <span class="font-mono text-xs text-muted-foreground">
        scrub it, hover a legend entry to spotlight that series, click to lock
        it
      </span>
      <ReplayButton onclick={onReplay} />
    </div>
    <div class="h-72">
      <AreaChart
        data={series}
        {config}
        stackType={tweaks.stacked ? "stacked" : "default"}
        {bloom}
        animationDuration={tweaks.duration}
        {replayToken}
      >
        <XAxis dataKey="month" />
        <YAxis />
        <Legend isClickable />
        <Tooltip labelKey="month" />
        <Area
          dataKey="desktop"
          variant={tweaks.primaryVariant}
          strokeVariant="dashed"
          isClickable
        >
          <ActiveDot variant="colored-border" />
        </Area>
        <Area dataKey="mobile" variant={tweaks.secondaryVariant} isClickable>
          <ActiveDot variant="colored-border" />
        </Area>
      </AreaChart>
    </div>
  </div>
</header>
