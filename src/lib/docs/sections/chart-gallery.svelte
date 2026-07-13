<script lang="ts">
  import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    type BloomInput,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    Radar,
    RadarChart,
    Tooltip,
    XAxis,
    YAxis,
  } from "$lib/registry/dither-kit"
  import {
    addCmd,
    areaCode,
    barCode,
    config,
    lineCode,
    pieCode,
    pieConfig,
    pieData,
    type Pm,
    type ReplayKey,
    type Replays,
    radarCode,
    radarData,
    regItem,
    series,
    type Tweaks,
  } from "../content"
  import DitherStrip from "../ui/dither-strip.svelte"
  import ReplayButton from "../ui/replay-button.svelte"
  import Showcase from "../ui/showcase.svelte"

  let {
    pm,
    tweaks,
    bloom,
    replays,
    onReplay,
  }: {
    pm: Pm
    tweaks: Tweaks
    bloom: BloomInput
    replays: Replays
    onReplay: (key: ReplayKey) => void
  } = $props()
</script>

<div class="flex flex-col gap-14">
  <div class="flex items-center gap-3">
    <h2 class="font-pixel-geist text-lg text-foreground">charts</h2>
    <DitherStrip class="h-1.5 flex-1" />
    <span class="font-mono text-xs text-muted-foreground">
      tweak these charts from the floating panel →
    </span>
  </div>

  <Showcase
    title="area"
    install={addCmd(pm, regItem("area-chart"))}
    code={areaCode(tweaks)}
  >
    {#snippet toolbar()}
      <ReplayButton onclick={() => onReplay("area")} />
    {/snippet}
    <AreaChart
      data={series}
      {config}
      stackType={tweaks.stacked ? "stacked" : "default"}
      {bloom}
      animationDuration={tweaks.duration}
      replayToken={replays.area}
    >
      <XAxis dataKey="month" />
      <YAxis />
      <Legend isClickable />
      <Tooltip labelKey="month" />
      <Area dataKey="desktop" variant={tweaks.primaryVariant} />
      <Area dataKey="mobile" variant={tweaks.secondaryVariant} />
    </AreaChart>
  </Showcase>

  <Showcase
    title="bar"
    install={addCmd(pm, regItem("bar-chart"))}
    code={barCode(tweaks)}
  >
    {#snippet toolbar()}
      <ReplayButton onclick={() => onReplay("bar")} />
    {/snippet}
    <BarChart
      data={series}
      {config}
      stackType={tweaks.stacked ? "stacked" : "default"}
      {bloom}
      animationDuration={tweaks.duration}
      replayToken={replays.bar}
    >
      <XAxis dataKey="month" />
      <YAxis />
      <Legend isClickable />
      <Tooltip labelKey="month" />
      <Bar dataKey="desktop" variant={tweaks.primaryVariant} />
      <Bar dataKey="mobile" variant={tweaks.secondaryVariant} />
    </BarChart>
  </Showcase>

  <Showcase
    title="line"
    install={addCmd(pm, regItem("area-chart"))}
    code={lineCode(tweaks)}
  >
    {#snippet toolbar()}
      <ReplayButton onclick={() => onReplay("line")} />
    {/snippet}
    <LineChart
      data={series}
      {config}
      {bloom}
      animationDuration={tweaks.duration}
      replayToken={replays.line}
    >
      <XAxis dataKey="month" />
      <YAxis />
      <Legend isClickable />
      <Tooltip labelKey="month" />
      <Line dataKey="desktop" />
      <Line dataKey="mobile" strokeVariant="dashed" />
    </LineChart>
  </Showcase>

  <div class="grid gap-14 lg:grid-cols-2 lg:gap-8">
    <Showcase
      title="pie"
      install={addCmd(pm, regItem("pie-chart"))}
      code={pieCode(tweaks)}
      tall
    >
      {#snippet toolbar()}
        <ReplayButton onclick={() => onReplay("pie")} />
      {/snippet}
      <PieChart
        data={pieData}
        config={pieConfig}
        dataKey="visitors"
        nameKey="browser"
        innerRadius={tweaks.donutRadius}
        {bloom}
        animationDuration={tweaks.duration}
        replayToken={replays.pie}
      >
        <Legend isClickable align="center" />
        <Tooltip />
        <Pie variant={tweaks.primaryVariant} />
      </PieChart>
    </Showcase>

    <Showcase
      title="radar"
      install={addCmd(pm, regItem("radar-chart"))}
      code={radarCode(tweaks)}
      tall
    >
      {#snippet toolbar()}
        <ReplayButton onclick={() => onReplay("radar")} />
      {/snippet}
      <RadarChart
        data={radarData}
        {config}
        nameKey="skill"
        {bloom}
        animationDuration={tweaks.duration}
        replayToken={replays.radar}
      >
        <Legend isClickable align="center" />
        <Tooltip />
        <Radar dataKey="desktop" variant={tweaks.primaryVariant} />
        <Radar dataKey="mobile" variant={tweaks.secondaryVariant} />
      </RadarChart>
    </Showcase>
  </div>
</div>
