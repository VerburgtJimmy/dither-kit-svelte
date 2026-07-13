<script lang="ts">
  /** The page's signature motif: a strip of ordered-dither checkerboard that
   * fades out at the edges. */
  let { class: className = "" }: { class?: string } = $props()
</script>

<div
  aria-hidden="true"
  class="text-border {className}"
  style:background-image="repeating-conic-gradient(currentColor 0% 25%, transparent 0% 50%)"
  style:background-size="6px 6px"
  style:mask-image="linear-gradient(to right, transparent, black 18%, black 82%, transparent)"
></div>
