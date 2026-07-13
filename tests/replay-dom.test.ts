/** End-to-end replay: replayToken prop bump -> root -> state -> canvas loop ->
 * markEntranceDone -> Dot opacity. The Dot group's opacity is the observable:
 * 0 while an entrance is pending, 1 once it completes. */
import { render } from "@testing-library/svelte"
import { flushSync } from "svelte"
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"
import ReplayFixture from "./fixtures/replay-fixture.svelte"

let queue: FrameRequestCallback[] = []
const origRaf = globalThis.requestAnimationFrame
const origCaf = globalThis.cancelAnimationFrame
const pump = (now: number) => {
  const cbs = queue
  queue = []
  for (const cb of cbs) cb(now)
  flushSync()
}

beforeAll(() => {
  for (const [prop, value] of [
    ["clientWidth", 600],
    ["clientHeight", 240],
  ] as const) {
    Object.defineProperty(HTMLElement.prototype, prop, {
      configurable: true,
      get: () => value,
    })
  }
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  }
  const ctx2d = {
    clearRect: vi.fn(),
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    fillStyle: "",
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx2d as unknown as RenderingContext
  )
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) => {
    queue.push(cb)
    return queue.length
  }
  globalThis.cancelAnimationFrame = () => {}
})
afterAll(() => {
  for (const prop of ["clientWidth", "clientHeight"]) {
    delete (HTMLElement.prototype as unknown as Record<string, unknown>)[prop]
  }
  vi.restoreAllMocks()
  globalThis.requestAnimationFrame = origRaf
  globalThis.cancelAnimationFrame = origCaf
})

describe("replayToken end to end", () => {
  it("re-plays the entrance through the mounted chart", async () => {
    const { container, rerender } = render(ReplayFixture, {
      props: { replayToken: 0 },
    })
    flushSync()

    const dotGroup = () =>
      container.querySelector("svg[role='img'] g[style*='opacity']")
    expect(dotGroup()).toBeTruthy()
    expect((dotGroup() as HTMLElement).style.opacity).toBe("0")

    pump(1000) // entrance starts
    pump(1200) // past the 100ms duration: markEntranceDone fires
    expect((dotGroup() as HTMLElement).style.opacity).toBe("1")

    await rerender({ replayToken: 1 })
    flushSync()
    expect((dotGroup() as HTMLElement).style.opacity).toBe("0") // re-armed

    pump(1300)
    pump(1500)
    expect((dotGroup() as HTMLElement).style.opacity).toBe("1") // replayed
  })
})
