<script lang="ts">
  import {
    type ChartConfig,
    Legend,
    Pie,
    PieChart,
    Tooltip,
  } from "../../src/lib/registry/dither-kit"

  const data = [
    { month: "Jan", desktop: 186 },
    { month: "Feb", desktop: 240 },
    { month: "Mar", desktop: 210 },
  ]
  // Pie config keys are slice NAMES (looked up via nameKey).
  const config: ChartConfig = {
    Jan: { color: "blue" },
    Feb: { color: "purple" },
    Mar: { color: "pink" },
  }
</script>

<div style="width: 600px; height: 240px">
  <PieChart {data} {config} dataKey="desktop" nameKey="month">
    <Legend align="center" />
    <Tooltip />
    <Pie />
  </PieChart>
</div>
