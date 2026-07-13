<script lang="ts">
  import { TOKEN_CLASS, tokenize } from "./highlight"

  let { code }: { code: string } = $props()

  const tokens = $derived(tokenize(code))
</script>

{#each tokens as t (t.start)}{#if t.type}<span class={TOKEN_CLASS[t.type]}
    >{t.text}</span
  >{:else}{t.text}{/if}{/each}
