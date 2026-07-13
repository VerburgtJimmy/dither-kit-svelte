<script lang="ts">
  import {
    DitherGradient,
    type DitherColor,
    type GradientDirection,
  } from "$lib/registry/dither-kit"
  import { addCmd, gradientCode, type Pm, regItem } from "../content"
  import Pill from "../ui/pill.svelte"
  import Showcase from "../ui/showcase.svelte"

  let { pm }: { pm: Pm } = $props()

  const GRADIENT_COLORS: DitherColor[] = [
    "purple",
    "blue",
    "green",
    "pink",
    "orange",
    "red",
  ]
  const DIRECTIONS: GradientDirection[] = ["up", "down", "left", "right"]

  let from = $state<DitherColor>("purple")
  let to = $state<DitherColor | null>(null)
  let direction = $state<GradientDirection>("up")
</script>

<Showcase
  title="gradient"
  install={addCmd(pm, regItem("gradient"))}
  code={gradientCode({ from, to, direction })}
>
  <div class="flex h-full flex-col gap-3">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div class="flex items-center gap-1.5">
        {#each DIRECTIONS as d (d)}
          <Pill label={d} active={direction === d} onclick={() => (direction = d)} />
        {/each}
      </div>
      <div class="flex items-center gap-1.5">
        <span class="font-mono text-[11px] text-muted-foreground">from</span>
        {#each GRADIENT_COLORS as c (c)}
          <Pill label={c} active={from === c} onclick={() => (from = c)} />
        {/each}
      </div>
      <div class="flex items-center gap-1.5">
        <span class="font-mono text-[11px] text-muted-foreground">to</span>
        <Pill label="transparent" active={to === null} onclick={() => (to = null)} />
        <Pill label="blue" active={to === "blue"} onclick={() => (to = "blue")} />
        <Pill label="pink" active={to === "pink"} onclick={() => (to = "pink")} />
      </div>
    </div>
    <div class="relative flex-1 overflow-hidden rounded-lg border">
      <DitherGradient {from} to={to ?? "transparent"} {direction} opacity={0.85} />
      <div class="relative flex h-full flex-col justify-end gap-1 p-5">
        <span class="font-pixel-geist text-sm text-foreground">
          your footer
        </span>
        <span class="font-mono text-[11px] text-muted-foreground">
          the wash fills whatever relative container it sits in
        </span>
      </div>
    </div>
  </div>
</Showcase>
