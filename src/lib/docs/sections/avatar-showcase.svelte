<script lang="ts">
  import { DitherAvatar } from "$lib/registry/dither-kit"
  import { addCmd, avatarCode, type Pm, regItem } from "../content"
  import Pill from "../ui/pill.svelte"
  import ReplayButton from "../ui/replay-button.svelte"
  import Showcase from "../ui/showcase.svelte"

  let { pm }: { pm: Pm } = $props()

  const SAMPLE_NAMES = [
    "ada",
    "grace",
    "alan",
    "edsger",
    "barbara",
    "linus",
    "margaret",
    "dennis",
    "radia",
    "donald",
    "guido",
    "brendan",
  ]

  let name = $state("dan")
  let hue = $state(210)
  let auto = $state(true)
  let replayToken = $state(0)
</script>

<Showcase
  title="avatar"
  install={addCmd(pm, regItem("avatar"))}
  code={avatarCode({ name, hue: auto ? null : hue })}
>
  {#snippet toolbar()}
    <ReplayButton onclick={() => (replayToken += 1)} />
  {/snippet}
  <div class="flex h-full flex-col justify-between gap-4 py-1">
    <div class="flex flex-wrap items-center gap-4">
      <DitherAvatar
        {name}
        hue={auto ? undefined : hue}
        size={96}
        bloom="aura"
        {replayToken}
      />
      <div class="flex min-w-48 flex-1 flex-col gap-2.5">
        <input
          bind:value={name}
          placeholder="type a name"
          class="w-full rounded-lg border bg-card/60 px-3 py-2 font-mono text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/25"
        />
        <div class="flex items-center gap-2.5">
          <Pill label="hue from name" active={auto} onclick={() => (auto = !auto)} />
          <input
            type="range"
            min={0}
            max={358}
            step={2}
            bind:value={hue}
            disabled={auto}
            aria-label="Avatar hue"
            class="hue-slider h-1.5 flex-1 cursor-pointer appearance-none rounded-full disabled:cursor-default disabled:opacity-30"
          />
        </div>
        <span class="font-mono text-[11px] leading-relaxed text-muted-foreground">
          deterministic from the name: 32 mirrored pattern bits × 2 mirror axes
          × 180 hues ≈
          <span class="text-foreground">1.5 trillion avatars</span>. half fold
          left/right, half fold top/bottom.
        </span>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-2.5">
      {#each SAMPLE_NAMES as n (n)}
        <button
          type="button"
          onclick={() => (name = n)}
          aria-label="Use the name {n}"
          class="rounded-md p-1 transition-colors hover:bg-card"
        >
          <DitherAvatar name={n} class="size-9" animate={false} />
        </button>
      {/each}
    </div>
  </div>
</Showcase>

<style>
  .hue-slider {
    background: linear-gradient(
      to right,
      hsl(0 85% 58%),
      hsl(60 85% 58%),
      hsl(120 85% 58%),
      hsl(180 85% 58%),
      hsl(240 85% 58%),
      hsl(300 85% 58%),
      hsl(358 85% 58%)
    );
  }
  .hue-slider::-webkit-slider-thumb {
    appearance: none;
    width: 0.875rem;
    height: 0.875rem;
    border-radius: 9999px;
    border: 1px solid var(--background);
    background: var(--foreground);
  }
  .hue-slider::-moz-range-thumb {
    width: 0.875rem;
    height: 0.875rem;
    border-radius: 9999px;
    border: 1px solid var(--background);
    background: var(--foreground);
  }
</style>
