import { CartesianChartState } from "../../src/lib/registry/dither-kit/chart-context.svelte"

/** Builds a chart state fed by a reactive input, plus a bump for replayToken,
 * so tests can verify the replay chain outside the DOM. */
export function makeRevisionHarness() {
  const input = $state({ replayToken: 0 })
  const data = [
    { month: "Jan", desktop: 186 },
    { month: "Feb", desktop: 240 },
    { month: "Mar", desktop: 210 },
  ]
  const chart = new CartesianChartState(() => ({
    chartType: "area" as const,
    data,
    config: { desktop: { color: "blue" as const } },
    stackType: "default" as const,
    dimensions: { width: 600, height: 240 },
    margins: { top: 10, right: 12, bottom: 22, left: 36 },
    animate: true,
    animationDuration: 900,
    replayToken: input.replayToken,
    markerIndex: null,
    hovered: false,
    bloom: "off" as const,
    bloomOnHover: false,
  }))
  return {
    chart,
    bump() {
      input.replayToken += 1
    },
  }
}
