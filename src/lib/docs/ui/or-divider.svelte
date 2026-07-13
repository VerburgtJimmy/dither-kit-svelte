<script lang="ts">
  import DitherStrip from "./dither-strip.svelte"

  let { label = "or" }: { label?: string } = $props()
</script>

<div class="flex items-center gap-3">
  <DitherStrip class="h-1.5 flex-1" />
  <span
    class="font-mono text-[11px] text-muted-foreground uppercase select-none"
  >
    {label}
  </span>
  <DitherStrip class="h-1.5 flex-1" />
</div>
