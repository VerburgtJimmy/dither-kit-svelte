<script lang="ts">
  import Area from "../../src/lib/registry/dither-kit/area.svelte"
  import AreaChart from "../../src/lib/registry/dither-kit/area-chart.svelte"
  import type { ChartConfig } from "../../src/lib/registry/dither-kit"
  import Dot from "../../src/lib/registry/dither-kit/dot.svelte"

  let { replayToken = 0 }: { replayToken?: number } = $props()

  const data = [
    { month: "Jan", desktop: 186 },
    { month: "Feb", desktop: 240 },
    { month: "Mar", desktop: 210 },
  ]
  const config: ChartConfig = { desktop: { label: "Desktop", color: "blue" } }
</script>

<div style="width: 600px; height: 240px">
  <AreaChart {data} {config} {replayToken} animationDuration={100}>
    <Area dataKey="desktop">
      <Dot />
    </Area>
  </AreaChart>
</div>
