<script lang="ts">
  import {
    type ChartConfig,
    Legend,
    Radar,
    RadarChart,
  } from "../../src/lib/registry/dither-kit"

  const data = [
    { skill: "Speed", desktop: 80, mobile: 60 },
    { skill: "Power", desktop: 55, mobile: 70 },
    { skill: "Range", desktop: 90, mobile: 40 },
    { skill: "Focus", desktop: 65, mobile: 85 },
    { skill: "Craft", desktop: 75, mobile: 55 },
  ]
  const config: ChartConfig = {
    desktop: { label: "Desktop", color: "blue" },
    mobile: { label: "Mobile", color: "purple" },
  }
</script>

<div style="width: 600px; height: 240px">
  <RadarChart {data} {config} nameKey="skill">
    <Legend align="center" />
    <Radar dataKey="desktop" />
    <Radar dataKey="mobile" variant="hatched" />
  </RadarChart>
</div>
