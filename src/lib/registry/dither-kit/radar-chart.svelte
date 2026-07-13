<script lang="ts" generics="TData extends object">
  import type { RadarChartProps } from "./polar-context.svelte"
  import PolarRoot from "./polar-root.svelte"
  import RadarCanvas from "./radar-canvas.svelte"
  import RadarFrame from "./radar-frame.svelte"

  /** Composable dither **radar** chart. Compose `<Radar>` series, `<Legend>`, … inside. */
  let props: RadarChartProps<TData> = $props()
</script>

<PolarRoot chartType="radar" Canvas={RadarCanvas} dataKey="" {...props}>
  {#snippet backDecoration()}
    <RadarFrame />
  {/snippet}
</PolarRoot>
