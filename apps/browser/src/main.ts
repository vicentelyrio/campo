import {
  buildSnapshot,
  createGameLoop,
  createGamePipeline,
  createInitialState,
} from "@campo/engine"
import { CanvasRenderer } from "@campo/browser-renderer"
import { KeyboardInputSource } from "@campo/browser-input"
import { createBrowserLoopDriver } from "./loop-driver.js"
import { fitCanvasToContainer, onContainerResize } from "./canvas-size.js"

const CELL_WIDTH = 14
const CELL_HEIGHT = 20

const canvas = document.querySelector<HTMLCanvasElement>("#game")
if (!canvas) throw new Error("browser-app: #game canvas not found")

const state = createInitialState()
const pipeline = createGamePipeline()

const renderer = new CanvasRenderer(canvas)
const input = new KeyboardInputSource()
const driver = createBrowserLoopDriver()

function getViewport() {
  const { width, height } = fitCanvasToContainer(canvas!)
  return {
    cols: Math.floor(width / CELL_WIDTH),
    rows: Math.floor(height / CELL_HEIGHT),
  }
}

let viewport = getViewport()

renderer.init()
input.init()

let running = true

const loop = createGameLoop(driver, (deltaMs) => {
  const intents = input.poll()

  if (intents.some((intent) => intent.type === "quit")) {
    shutdown()
    return
  }

  pipeline.step(state, { intents, dtMs: deltaMs })
  renderer.draw(buildSnapshot(state, viewport))
})

const stopResizeObserver = onContainerResize(canvas, ({ width, height }) => {
  viewport = {
    cols: Math.floor(width / CELL_WIDTH),
    rows: Math.floor(height / CELL_HEIGHT),
  }
  renderer.init()
})

function shutdown(): void {
  if (!running) return
  running = false
  loop.stop()
  input.destroy()
  renderer.destroy()
  stopResizeObserver()
}

window.addEventListener("beforeunload", shutdown)

loop.start()
