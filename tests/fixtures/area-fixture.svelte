<script lang="ts">
  import {
    ActiveDot,
    Area,
    AreaChart,
    type ChartConfig,
    Grid,
    Legend,
    Tooltip,
    XAxis,
    YAxis,
  } from "../../src/lib/registry/dither-kit"

  const data = [
    { month: "Jan", desktop: 186 },
    { month: "Feb", desktop: 240 },
    { month: "Mar", desktop: 210 },
  ]
  const config: ChartConfig = { desktop: { label: "Desktop", color: "blue" } }
</script>

<div style="width: 600px; height: 240px">
  <AreaChart {data} {config}>
    <Grid />
    <XAxis dataKey="month" />
    <YAxis />
    <Legend isClickable />
    <Tooltip labelKey="month" />
    <Area dataKey="desktop" isClickable>
      <ActiveDot />
    </Area>
  </AreaChart>
</div>
