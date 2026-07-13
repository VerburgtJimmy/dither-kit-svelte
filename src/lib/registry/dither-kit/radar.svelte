<script lang="ts">
  import type { AreaVariant } from "./chart-context.svelte"
  import { getChartLayer } from "./layer-context"
  import { usePolarPart } from "./polar-context.svelte"

  /**
   * One radar series - a closed polygon over the spokes. Sets this series'
   * fill variant; the dithered polygon is painted on the canvas - this part
   * renders nothing itself.
   */
  let { dataKey, variant = "gradient" }: {
    dataKey: string
    variant?: AreaVariant
  } = $props()

  const layer = getChartLayer()
  const ctx = usePolarPart("Radar", "radar")

  // One-shot dev warning at init.
  // svelte-ignore state_referenced_locally
  if (import.meta.env.DEV && layer === "svg" && !ctx.config[dataKey]) {
    // svelte-ignore state_referenced_locally
    console.warn(
      `<Radar dataKey="${dataKey}" />: "${dataKey}" is not in the chart \`config\`. Add it so the series has a colour and label.`
    )
  }

  // Register in the svg pass only, so the other passes don't thrash the spec.
  $effect(() => {
    if (layer !== "svg") return
    ctx.registerVariant(dataKey, variant)
    return () => ctx.unregisterVariant(dataKey)
  })
</script>
