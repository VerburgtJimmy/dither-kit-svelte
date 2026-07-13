/** Tiny Svelte-ish tokenizer for the docs snippets. No dependency, themed to
 * the dither palette, adapts to light and dark via classes. */

export type TokenType =
  | "comment"
  | "string"
  | "tag"
  | "attr"
  | "number"
  | "punct"

const TOKEN_RE =
  /(<!--[\s\S]*?-->|\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+(?:\.\d+)?\b|\btrue\b|\bfalse\b)|([A-Za-z_]\w*(?==))|([{}()[\]=|,:])/g

export const TOKEN_CLASS: Record<TokenType, string> = {
  comment: "text-muted-foreground/60 italic",
  string: "text-emerald-600 dark:text-emerald-400",
  tag: "text-sky-600 dark:text-sky-400",
  number: "text-orange-600 dark:text-orange-400",
  attr: "text-violet-600 dark:text-violet-400",
  punct: "text-muted-foreground/70",
}

export type Token = { type: TokenType | null; text: string; start: number }

export function tokenize(code: string): Token[] {
  const tokens: Token[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN_RE)) {
    const start = m.index ?? 0
    if (start > last)
      tokens.push({ type: null, text: code.slice(last, start), start: last })
    const type: TokenType = m[1]
      ? "comment"
      : m[2]
        ? "string"
        : m[3]
          ? "tag"
          : m[4]
            ? "number"
            : m[5]
              ? "attr"
              : "punct"
    tokens.push({ type, text: m[0], start })
    last = start + m[0].length
  }
  if (last < code.length)
    tokens.push({ type: null, text: code.slice(last), start: last })
  return tokens
}
