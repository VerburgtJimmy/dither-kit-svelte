<script lang="ts">
  import {
    addCmd,
    type Pm,
    PMS,
    REGISTRY_URL,
    regItem,
    SETUP_PROMPT,
  } from "../content"
  import CodeBlock from "../ui/code-block.svelte"
  import CopyButton from "../ui/copy-button.svelte"
  import CopyLine from "../ui/copy-line.svelte"
  import DitherStrip from "../ui/dither-strip.svelte"
  import OrDivider from "../ui/or-divider.svelte"
  import Pill from "../ui/pill.svelte"

  let {
    pm,
    onPmChange,
  }: { pm: Pm; onPmChange: (pm: Pm) => void } = $props()

  const registries = `// components.json\n{\n  "registries": {\n    "@dither-kit": "${REGISTRY_URL}"\n  }\n}`
</script>

<section class="flex flex-col gap-5">
  <div class="flex items-center gap-3">
    <h2 class="font-pixel-geist text-lg text-foreground">install</h2>
    <DitherStrip class="h-1.5 flex-1" />
    <div class="flex items-center gap-1.5">
      {#each PMS as p (p)}
        <Pill label={p} active={pm === p} onclick={() => onPmChange(p)} />
      {/each}
    </div>
  </div>

  <div class="flex flex-col gap-2">
    <span class="font-mono text-xs text-muted-foreground">
      add a chart, no config needed: it pulls
      <span class="text-foreground">core</span> and its deps automatically
    </span>
    <div class="flex flex-col gap-1.5">
      <CopyLine text={addCmd(pm, regItem("area-chart"))} />
      <CopyLine text={addCmd(pm, regItem("pie-chart"))} />
      <CopyLine text={addCmd(pm, regItem("dither-kit"))} />
    </div>
  </div>

  <div class="flex flex-col gap-3">
    <OrDivider />
    <CopyButton text={SETUP_PROMPT} label="copy setup prompt" icon="sparkles" />
    <span class="text-center font-mono text-[11px] text-muted-foreground">
      paste into Claude Code, Cursor, or any agent to install + wire up a chart
    </span>
  </div>

  <p class="font-mono text-[11px] leading-relaxed text-muted-foreground">
    also available: <span class="text-foreground">bar-chart</span>,
    <span class="text-foreground">radar-chart</span>, and
    <span class="text-foreground">core</span>. swap the last path segment.
    files land in
    <span class="text-foreground">src/lib/components/dither-kit/</span>.
  </p>

  <details class="group flex flex-col gap-2">
    <summary
      class="cursor-pointer font-mono text-xs text-muted-foreground marker:content-['']"
    >
      <span class="text-foreground group-open:hidden">
        + prefer the @dither-kit namespace?
      </span>
      <span class="hidden text-foreground group-open:inline">
        − use the @dither-kit namespace
      </span>
    </summary>
    <div class="mt-2 flex flex-col gap-2">
      <span class="font-mono text-[11px] leading-relaxed text-muted-foreground">
        register it once in
        <span class="text-foreground">components.json</span>, then add by
        <span class="text-foreground">@name</span>:
      </span>
      <CodeBlock code={registries} />
      <CopyLine text={addCmd(pm, "@dither-kit/area-chart")} />
    </div>
  </details>
</section>
