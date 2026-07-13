<script lang="ts">
  import {
    bloomOf,
    type Pm,
    type ReplayKey,
    type Replays,
    type Tweaks,
  } from "$lib/docs/content"
  import ChartGallery from "$lib/docs/sections/chart-gallery.svelte"
  import DocsFooter from "$lib/docs/sections/docs-footer.svelte"
  import ExtrasSection from "$lib/docs/sections/extras-section.svelte"
  import HeroSection from "$lib/docs/sections/hero-section.svelte"
  import InstallSection from "$lib/docs/sections/install-section.svelte"
  import KnobsSection from "$lib/docs/sections/knobs-section.svelte"
  import TweaksPanel from "$lib/docs/tweaks-panel.svelte"
  import DitherStrip from "$lib/docs/ui/dither-strip.svelte"
  import { PageTheme } from "$lib/docs/ui/page-theme.svelte"

  const theme = new PageTheme()
  let pm = $state<Pm>("npm")

  const replays: Replays = $state({
    hero: 0,
    area: 0,
    bar: 0,
    line: 0,
    pie: 0,
    radar: 0,
  })
  const replay = (key: ReplayKey) => {
    replays[key] += 1
  }
  const replayAll = () => {
    for (const key of Object.keys(replays) as ReplayKey[]) replays[key] += 1
  }

  const tweaks: Tweaks = $state({
    bloomPreset: "aura",
    blur: 24,
    brightness: 2.9,
    opacity: 0.1,
    saturate: 3,
    primaryVariant: "gradient",
    secondaryVariant: "hatched",
    stacked: true,
    donutRadius: 0.5,
    duration: 900,
  })
  const bloom = $derived(bloomOf(tweaks))
</script>

<svelte:head>
  <title>dither-kit-svelte</title>
  <meta
    name="description"
    content="Composable dithered charts for shadcn-svelte: area, line, bar, pie and radar on a tiny ordered-dither canvas engine."
  />
</svelte:head>

<div
  class={`min-h-screen bg-background text-foreground ${theme.light ? "" : "dark"}`}
>
  <DitherStrip class="h-2 w-full" />

  <div class="mx-auto flex max-w-4xl flex-col gap-20 px-6 py-16">
    <HeroSection
      light={theme.light}
      onToggleTheme={theme.toggle}
      {tweaks}
      {bloom}
      replayToken={replays.hero}
      onReplay={() => replay("hero")}
    />
    <InstallSection {pm} onPmChange={(p) => (pm = p)} />
    <ChartGallery {pm} {tweaks} {bloom} {replays} onReplay={replay} />
    <KnobsSection />
    <ExtrasSection {pm} />
    <DocsFooter />
  </div>

  <DitherStrip class="h-2 w-full" />
  <TweaksPanel {tweaks} onReplayAll={replayAll} />
</div>
