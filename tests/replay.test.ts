/** The replay chain: replayToken -> revision -> the rAF loop re-running its
 * entrance. Covers both halves separately so a break points at its layer. */
import { describe, expect, it, vi } from "vitest"
import { startCartesianLoop } from "../src/lib/registry/dither-kit/cartesian-loop"
import type { CartesianChartState } from "../src/lib/registry/dither-kit/chart-context.svelte"
import { PALETTE } from "../src/lib/registry/dither-kit/palette"
import { makeRevisionHarness } from "./fixtures/revision-harness.svelte"

describe("revision state chain", () => {
  it("bumps revision and re-arms entranceDone when replayToken changes", () => {
    const { chart, bump } = makeRevisionHarness()
    expect(chart.revision).toBe(0)
    expect(chart.entranceDone).toBe(false) // animate: entrance pending

    chart.markEntranceDone()
    expect(chart.entranceDone).toBe(true)

    bump()
    expect(chart.revision).toBe(1)
    expect(chart.entranceDone).toBe(false) // re-armed for the replay

    bump()
    expect(chart.revision).toBe(2)
  })
})

describe("cartesian loop replay", () => {
  it("replays the entrance when state.revision bumps", () => {
    // Recording 2d context; getContext is stubbed for both the visible canvas
    // and the offscreen one the loop creates.
    const ctx2d = {
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      fillRect: vi.fn(),
      fillStyle: "",
    }
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(ctx2d as unknown as RenderingContext)

    // Manual rAF pump.
    let queue: FrameRequestCallback[] = []
    const origRaf = globalThis.requestAnimationFrame
    const origCaf = globalThis.cancelAnimationFrame
    globalThis.requestAnimationFrame = (cb: FrameRequestCallback) => {
      queue.push(cb)
      return queue.length
    }
    globalThis.cancelAnimationFrame = () => {}
    const pump = (now: number) => {
      const cbs = queue
      queue = []
      for (const cb of cbs) cb(now)
    }

    const cols = 40
    const rows = 20
    const markEntranceDone = vi.fn()
    const state = {
      ready: true,
      animate: true,
      animationDuration: 100,
      revision: 0,
      chartType: "area",
      stackType: "default",
      configKeys: ["a"],
      seriesSpecs: {},
      selectedDataKey: null,
      focusDataKey: null,
      hoverIndex: null,
      markerIndex: null,
      isMouseInChart: false,
      hovered: false,
      bloom: "off",
      bloomOnHover: false,
      dataLength: 3,
      seedOf: () => PALETTE.blue,
      markEntranceDone,
    } as unknown as CartesianChartState
    const surface = {
      top: new Array(cols).fill(5),
      floor: new Array(cols).fill(15),
    }

    const stop = startCartesianLoop({
      canvas: document.createElement("canvas"),
      bloomCanvas: null,
      cols,
      rows,
      state: { current: state },
      targets: { current: { a: surface } },
      stars: { current: [] },
    })
    expect(stop).toBeTypeOf("function")

    pump(1000) // entrance starts
    pump(1150) // past the 100ms duration: entrance completes
    expect(markEntranceDone).toHaveBeenCalledTimes(1)

    ;(state as { revision: number }).revision = 1 // replayToken bumped
    pump(1300) // loop sees the new revision, restarts the entrance
    pump(1450) // entrance completes again
    expect(markEntranceDone).toHaveBeenCalledTimes(2)

    stop?.()
    getContext.mockRestore()
    globalThis.requestAnimationFrame = origRaf
    globalThis.cancelAnimationFrame = origCaf
  })
})
