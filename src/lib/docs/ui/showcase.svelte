<script lang="ts">
  import type { Snippet } from "svelte"
  import CodeBlock from "./code-block.svelte"
  import { CopyState } from "./copy-state.svelte"
  import Icon from "./icon.svelte"
  import Pill from "./pill.svelte"

  /** A demo card with a preview/code tab switch and a copyable install line. */
  let {
    title,
    install,
    code,
    toolbar,
    children,
    tall = false,
  }: {
    title: string
    install: string
    code: string
    toolbar?: Snippet
    children: Snippet
    tall?: boolean
  } = $props()

  let tab = $state<"preview" | "code">("preview")
  const copy = new CopyState()
</script>

<section
  id={title.toLowerCase().replace(/[^a-z]+/g, "-")}
  class="flex flex-col gap-4"
>
  <div class="flex flex-wrap items-center gap-2">
    <h3 class="font-pixel-geist text-sm text-foreground">{title}</h3>
    <button
      type="button"
      onclick={() => copy.copy(install)}
      class="hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground sm:flex"
    >
      <Icon name={copy.copied ? "check" : "copy"} class="size-3" />
      {install.split(" add ").pop()}
    </button>
    <div class="ml-auto flex items-center gap-1.5">
      {@render toolbar?.()}
      <Pill
        label="preview"
        active={tab === "preview"}
        onclick={() => (tab = "preview")}
      />
      <Pill label="code" active={tab === "code"} onclick={() => (tab = "code")} />
    </div>
  </div>

  {#if tab === "preview"}
    <div class={`relative ${tall ? "h-80" : "h-64"}`}>
      {@render children()}
    </div>
  {:else}
    <div class={`${tall ? "h-80" : "h-64"} overflow-y-auto`}>
      <CodeBlock {code} />
    </div>
  {/if}
</section>
