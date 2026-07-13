<script lang="ts">
  import { PROPS, SPARKLINE_CODE } from "../content"
  import Code from "../ui/code.svelte"
  import CodeBlock from "../ui/code-block.svelte"
  import DitherStrip from "../ui/dither-strip.svelte"
</script>

<section class="flex flex-col gap-4">
  <div class="flex items-baseline gap-3">
    <h2 class="font-pixel-geist text-lg text-foreground">knobs</h2>
    <DitherStrip class="h-1.5 flex-1 self-center" />
  </div>
  <dl class="flex flex-col gap-2.5 font-mono text-xs">
    {#each PROPS as [prop, desc] (prop)}
      <div
        class="grid items-baseline gap-1.5 sm:grid-cols-[10rem_1fr] sm:gap-4"
      >
        <dt>
          <code
            class="w-fit rounded-md border bg-card px-1.5 py-0.5 text-[11px] text-violet-600 dark:text-violet-400"
          >
            {prop}
          </code>
        </dt>
        <dd class="leading-relaxed text-muted-foreground">
          <Code code={desc} />
        </dd>
      </div>
    {/each}
  </dl>
  <CodeBlock code={SPARKLINE_CODE} />
</section>
