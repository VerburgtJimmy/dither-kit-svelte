<script lang="ts">
  import { getChartLayer } from "./layer-context"
  import { polarX, polarY } from "./polar"
  import { usePolarChart } from "./polar-context.svelte"

  const LEVELS = 4

  /** Built-in radar chrome: concentric polygon rings, spokes, and axis labels.
   * Rendered behind the dither canvas (back layer pass). */
  const layer = getChartLayer()
  const ctx = usePolarChart()

  const ring = (radius: number) => {
    const axes = ctx.radar?.axes ?? []
    return `${axes
      .map(
        (ax, i) =>
          `${i === 0 ? "M" : "L"}${polarX(ctx.center.x, radius, ax.angle).toFixed(1)},${polarY(ctx.center.y, radius, ax.angle).toFixed(1)}`
      )
      .join(" ")} Z`
  }

  const anchorOf = (angle: number) =>
    Math.abs(Math.cos(angle)) < 0.3
      ? "middle"
      : Math.cos(angle) > 0
        ? "start"
        : "end"
</script>

{#if layer === "back" && ctx.ready && ctx.radar}
  {@const axes = ctx.radar.axes}
  {@const cx = ctx.center.x}
  {@const cy = ctx.center.y}
  {@const R = ctx.outerRadius}
  <g>
    <g class="stroke-border" fill="none">
      {#each Array.from({ length: LEVELS }) as _, l}
        <path d={ring((R * (l + 1)) / LEVELS)} />
      {/each}
      {#each axes as ax, i (ax.label)}
        <line
          x1={cx}
          y1={cy}
          x2={polarX(cx, R, ax.angle)}
          y2={polarY(cy, R, ax.angle)}
          class={ctx.hoverIndex === i ? "stroke-foreground" : undefined}
        />
      {/each}
    </g>
    <g class="font-mono text-[10px]">
      {#each axes as ax, i (ax.label)}
        <text
          x={polarX(cx, R + 10, ax.angle)}
          y={polarY(cy, R + 10, ax.angle)}
          text-anchor={anchorOf(ax.angle)}
          dominant-baseline="central"
          class={ctx.hoverIndex === i
            ? "fill-foreground"
            : "fill-muted-foreground"}
        >
          {ax.label}
        </text>
      {/each}
    </g>
  </g>
{/if}
