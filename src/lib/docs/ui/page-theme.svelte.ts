const KEY = "dither-kit-theme"

// Storage can be disabled (private mode, embedded webviews); the toggle keeps
// working in memory either way.
const read = (): boolean => {
  try {
    return window.localStorage.getItem(KEY) === "light"
  } catch {
    return false
  }
}

const write = (light: boolean): void => {
  try {
    window.localStorage.setItem(KEY, light ? "light" : "dark")
  } catch {
    /* keep the in-memory toggle working */
  }
}

/** Page-scoped theme: the page swaps the `dark` class on its own wrapper.
 * Persisted per visitor, defaults to dark. */
export class PageTheme {
  light = $state(false)

  constructor() {
    if (typeof window !== "undefined") this.light = read()
  }

  toggle = () => {
    this.light = !this.light
    write(this.light)
  }
}
