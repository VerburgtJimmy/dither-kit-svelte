<script lang="ts">
  /** Tiny pill toggle used for tabs and boolean tweaks. */
  let {
    label,
    active = false,
    onclick,
  }: { label: string; active?: boolean; onclick: () => void } = $props()
</script>

<button
  type="button"
  {onclick}
  aria-pressed={active}
  class={`rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
    active
      ? "border-transparent bg-primary text-primary-foreground"
      : "text-muted-foreground hover:border-foreground/25 hover:text-foreground"
  }`}
>
  {label}
</button>
