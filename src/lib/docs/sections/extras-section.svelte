<script lang="ts">
  import type { Pm } from "../content"
  import DitherStrip from "../ui/dither-strip.svelte"
  import AvatarShowcase from "./avatar-showcase.svelte"
  import ButtonShowcase from "./button-showcase.svelte"
  import GradientShowcase from "./gradient-showcase.svelte"

  let { pm }: { pm: Pm } = $props()
</script>

<div class="flex flex-col gap-14">
  <div class="flex items-center gap-3">
    <h2 class="font-pixel-geist text-lg text-foreground">beyond charts</h2>
    <DitherStrip class="h-1.5 flex-1" />
    <span class="font-mono text-xs text-muted-foreground">
      standalone: none of these pull in the chart engine
    </span>
  </div>
  <AvatarShowcase {pm} />
  <ButtonShowcase {pm} />
  <GradientShowcase {pm} />
</div>
