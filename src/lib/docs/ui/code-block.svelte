<script lang="ts">
  import Code from "./code.svelte"
  import { CopyState } from "./copy-state.svelte"
  import Icon from "./icon.svelte"

  let { code }: { code: string } = $props()

  const copy = new CopyState()
</script>

<div class="group relative">
  <pre
    class="h-full overflow-x-auto rounded-lg border bg-card/60 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground"><code
      ><Code {code} /></code
    ></pre>
  <button
    type="button"
    onclick={() => copy.copy(code)}
    aria-label="Copy code"
    class="absolute top-2 right-2 rounded-md border bg-background/80 p-1.5 text-muted-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100"
  >
    <Icon name={copy.copied ? "check" : "copy"} class="size-3" />
  </button>
</div>
