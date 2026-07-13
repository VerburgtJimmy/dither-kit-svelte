export class CopyState {
  copied = $state(false)
  #timer: ReturnType<typeof setTimeout> | undefined

  copy = (text: string) => {
    navigator.clipboard?.writeText(text)
    this.copied = true
    clearTimeout(this.#timer)
    this.#timer = setTimeout(() => {
      this.copied = false
    }, 1400)
  }
}
