<script lang="ts">
  import type { AreaVariant } from "$lib/registry/dither-kit"
  import {
    BLOOM_PRESETS,
    type BloomPreset,
    type Tweaks,
    VARIANTS,
  } from "./content"
  import ReplayButton from "./ui/replay-button.svelte"

  /** Floating live-tweak panel. Every preview and code snippet on the page
   * follows this state. Stands in for the React site's DialKit. */
  let {
    tweaks,
    onReplayAll,
  }: { tweaks: Tweaks; onReplayAll: () => void } = $props()

  let open = $state(false)
</script>

<div class="fixed top-4 right-4 z-50 flex flex-col items-end gap-2">
  <button
    type="button"
    onclick={() => (open = !open)}
    aria-expanded={open}
    class="rounded-md border bg-background/80 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur transition-colors hover:border-foreground/25 hover:text-foreground"
  >
    {open ? "close" : "tweaks"}
  </button>

  {#if open}
    <div
      class="flex w-64 flex-col gap-3 rounded-lg border bg-background/90 p-3 font-mono text-[11px] text-muted-foreground shadow-lg backdrop-blur"
    >
      <label class="flex items-center justify-between gap-2">
        bloom
        <select
          bind:value={tweaks.bloomPreset}
          class="rounded-md border bg-card px-1.5 py-1 text-foreground"
        >
          {#each BLOOM_PRESETS as p (p)}
            <option value={p}>{p}</option>
          {/each}
        </select>
      </label>

      {#if tweaks.bloomPreset === "custom"}
        <label class="flex items-center justify-between gap-2">
          blur {tweaks.blur}px
          <input type="range" min={0} max={32} step={1} bind:value={tweaks.blur} class="w-28" />
        </label>
        <label class="flex items-center justify-between gap-2">
          brightness {tweaks.brightness}
          <input type="range" min={1} max={4} step={0.1} bind:value={tweaks.brightness} class="w-28" />
        </label>
        <label class="flex items-center justify-between gap-2">
          opacity {tweaks.opacity}
          <input type="range" min={0.05} max={1} step={0.05} bind:value={tweaks.opacity} class="w-28" />
        </label>
        <label class="flex items-center justify-between gap-2">
          saturate {tweaks.saturate}
          <input type="range" min={1} max={4} step={0.25} bind:value={tweaks.saturate} class="w-28" />
        </label>
      {/if}

      <label class="flex items-center justify-between gap-2">
        desktop
        <select
          bind:value={tweaks.primaryVariant}
          class="rounded-md border bg-card px-1.5 py-1 text-foreground"
        >
          {#each VARIANTS as v (v)}
            <option value={v}>{v}</option>
          {/each}
        </select>
      </label>
      <label class="flex items-center justify-between gap-2">
        mobile
        <select
          bind:value={tweaks.secondaryVariant}
          class="rounded-md border bg-card px-1.5 py-1 text-foreground"
        >
          {#each VARIANTS as v (v)}
            <option value={v}>{v}</option>
          {/each}
        </select>
      </label>

      <label class="flex items-center justify-between gap-2">
        stacked
        <input type="checkbox" bind:checked={tweaks.stacked} class="accent-current" />
      </label>

      <label class="flex items-center justify-between gap-2">
        donut {tweaks.donutRadius}
        <input type="range" min={0} max={0.8} step={0.05} bind:value={tweaks.donutRadius} class="w-28" />
      </label>

      <label class="flex items-center justify-between gap-2">
        entrance {tweaks.duration}ms
        <input type="range" min={300} max={2400} step={100} bind:value={tweaks.duration} class="w-28" />
      </label>

      <div class="flex items-center justify-between gap-2">
        replay all
        <ReplayButton onclick={onReplayAll} />
      </div>
    </div>
  {/if}
</div>
