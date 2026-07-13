/**
 * Mount smoke tests for the Svelte port - every chart family renders through
 * the full path (measure → runes controller → three layer passes → series/
 * variant registration → canvas mount) without throwing or looping. The Svelte
 * analogue of a React max-update-depth loop is `effect_update_depth_exceeded`,
 * which Svelte surfaces as a thrown error or console.error during flush.
 */
import { render } from "@testing-library/svelte"
import { flushSync } from "svelte"
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"
import type { Component } from "svelte"
import AreaFixture from "./fixtures/area-fixture.svelte"
import PieFixture from "./fixtures/pie-fixture.svelte"
import RadarFixture from "./fixtures/radar-fixture.svelte"
import SparkFixture from "./fixtures/spark-fixture.svelte"

// happy-dom has no layout engine, so clientWidth/clientHeight report 0 and the
// chart never reaches ready=true. Pin them so the full render path runs.
const overridden: Array<"clientWidth" | "clientHeight"> = []
beforeAll(() => {
  for (const [prop, value] of [
    ["clientWidth", 600],
    ["clientHeight", 240],
  ] as const) {
    // On HTMLElement (not Element) - happy-dom's own accessor lives there and
    // would shadow an Element.prototype override.
    Object.defineProperty(HTMLElement.prototype, prop, {
      configurable: true,
      get: () => value,
    })
    overridden.push(prop)
  }
  // happy-dom may not ship ResizeObserver; the charts only need it to exist - // the dimensions attachment measures once synchronously on attach.
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  }
})
afterAll(() => {
  for (const prop of overridden) {
    delete (HTMLElement.prototype as unknown as Record<string, unknown>)[prop]
  }
})

/** Render, flush effects, and surface update-depth loops however Svelte
 * reports them - thrown or routed through console.error. */
function mountsCleanly(fixture: Component) {
  const logged: string[] = []
  const spy = vi.spyOn(console, "error").mockImplementation((...args) => {
    logged.push(args.map(String).join(" "))
  })
  let thrown: unknown = null
  let container: HTMLElement | null = null
  try {
    container = render(fixture).container as HTMLElement
    flushSync()
  } catch (e) {
    thrown = e
  } finally {
    spy.mockRestore()
  }
  const all = [...logged, thrown ? String(thrown) : ""].join("\n")
  expect(all).not.toMatch(/effect_update_depth_exceeded|Maximum update depth/)
  expect(thrown).toBeNull()
  return container as HTMLElement
}

describe("charts mount cleanly (Svelte port)", () => {
  it("AreaChart mounts with full chrome and reaches ready", () => {
    const el = mountsCleanly(AreaFixture)
    // Measured → ready → front svg + canvas render; legend lands in the DOM pass.
    expect(el.querySelector("svg[role='img']")).toBeTruthy()
    expect(el.querySelector("canvas")).toBeTruthy()
    expect(el.textContent).toContain("Desktop")
  })

  it("PieChart mounts without a variant-registration loop", () => {
    const el = mountsCleanly(PieFixture)
    expect(el.querySelector("svg[role='img']")).toBeTruthy()
    expect(el.querySelector("canvas")).toBeTruthy()
    expect(el.textContent).toContain("Jan")
  })

  it("RadarChart mounts and renders the back-layer frame", () => {
    const el = mountsCleanly(RadarFixture)
    expect(el.querySelector("canvas")).toBeTruthy()
    // The radar frame's axis labels render in the back svg pass.
    expect(el.textContent).toContain("Speed")
  })

  it("Sparkline mounts without a revision loop", () => {
    const el = mountsCleanly(SparkFixture)
    expect(el.querySelector("canvas")).toBeTruthy()
  })
})
