<script lang="ts">
  import Icon from "./icon.svelte"

  let { onclick }: { onclick: () => void } = $props()
</script>

<button
  type="button"
  {onclick}
  aria-label="Replay entrance animation"
  class="rounded-md border p-1.5 text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
>
  <Icon name="refresh" class="size-3.5" />
</button>
