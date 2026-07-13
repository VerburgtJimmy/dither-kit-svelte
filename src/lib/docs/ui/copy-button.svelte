<script lang="ts">
  import { CopyState } from "./copy-state.svelte"
  import Icon from "./icon.svelte"

  /** Full-width button that copies a longer payload (e.g. the AI setup prompt). */
  let {
    text,
    label,
    icon = "copy",
  }: {
    text: string
    label: string
    icon?: "copy" | "sparkles"
  } = $props()

  const copy = new CopyState()
</script>

<button
  type="button"
  onclick={() => copy.copy(text)}
  class="group flex w-full items-center justify-center gap-2 rounded-lg border border-dashed bg-card/40 px-4 py-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-card hover:text-foreground"
>
  <span class="shrink-0 transition-colors group-hover:text-foreground">
    <Icon name={copy.copied ? "check" : icon} class="size-3.5" />
  </span>
  {copy.copied ? "copied to clipboard" : label}
</button>
