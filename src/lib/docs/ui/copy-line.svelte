<script lang="ts">
  import { CopyState } from "./copy-state.svelte"
  import Icon from "./icon.svelte"

  /** A copyable terminal line. */
  let { text }: { text: string } = $props()

  const copy = new CopyState()
</script>

<button
  type="button"
  onclick={() => copy.copy(text)}
  class="group flex w-full items-center justify-between gap-4 rounded-lg border bg-card/60 px-4 py-2.5 text-left font-mono text-xs text-foreground transition-colors hover:border-foreground/25 hover:bg-card"
>
  <span class="truncate">
    <span class="text-muted-foreground select-none">$ </span>{text}
  </span>
  <span
    class="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
  >
    <Icon name={copy.copied ? "check" : "copy"} class="size-3.5" />
  </span>
</button>
