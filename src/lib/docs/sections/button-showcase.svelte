<script lang="ts">
  import {
    type ButtonVariant,
    DitherButton,
    type DitherColor,
  } from "$lib/registry/dither-kit"
  import { addCmd, buttonCode, type Pm, regItem } from "../content"
  import Pill from "../ui/pill.svelte"
  import Showcase from "../ui/showcase.svelte"

  let { pm }: { pm: Pm } = $props()

  const BUTTON_VARIANTS: ButtonVariant[] = [
    "gradient",
    "dotted",
    "hatched",
    "solid",
  ]
  const BUTTON_COLORS: DitherColor[] = [
    "blue",
    "purple",
    "green",
    "pink",
    "orange",
    "red",
  ]

  let color = $state<DitherColor>("blue")
  let variant = $state<ButtonVariant>("gradient")
  let withBloom = $state(true)
</script>

<Showcase
  title="button"
  install={addCmd(pm, regItem("button"))}
  code={buttonCode({ color, variant, bloom: withBloom })}
>
  <div class="flex h-full flex-col justify-between gap-4 py-1">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div class="flex items-center gap-1.5">
        {#each BUTTON_VARIANTS as v (v)}
          <Pill label={v} active={variant === v} onclick={() => (variant = v)} />
        {/each}
      </div>
      <div class="flex items-center gap-1.5">
        {#each BUTTON_COLORS as c (c)}
          <Pill label={c} active={color === c} onclick={() => (color = c)} />
        {/each}
      </div>
      <Pill
        label="bloom"
        active={withBloom}
        onclick={() => (withBloom = !withBloom)}
      />
    </div>
    <div class="flex flex-1 flex-wrap content-center items-center gap-3">
      <DitherButton {color} {variant} bloom={withBloom ? "aura" : "off"}>
        save changes
      </DitherButton>
      <DitherButton
        {color}
        {variant}
        bloom={withBloom ? "aura" : "off"}
        class="px-6 py-3 text-sm"
      >
        deploy →
      </DitherButton>
      <DitherButton
        {color}
        {variant}
        bloom={withBloom ? "aura" : "off"}
        disabled
      >
        disabled
      </DitherButton>
    </div>
    <span class="font-mono text-[11px] leading-relaxed text-muted-foreground">
      a real <span class="text-foreground">&lt;button&gt;</span>. the dither
      eases denser on hover, denser still while pressed. size it with class
      like any button.
    </span>
  </div>
</Showcase>
