import {
  buildSnapshot,
  createGameLoop,
  createGamePipeline,
  createInitialState,
} from "@campo/engine"
import { TerminalRenderer } from "@campo/terminal-renderer"
import { TerminalInputSource } from "@campo/terminal-input"
import { createNodeLoopDriver } from "./loop-driver.js"
import { getTerminalSize } from "./terminal-size.js"

const state = createInitialState()
const pipeline = createGamePipeline()
const renderer = new TerminalRenderer()
const input = new TerminalInputSource()
const driver = createNodeLoopDriver()

function getViewport() {
  const { cols, rows } = getTerminalSize()
  return { cols, rows: rows - 1 }
}

let viewport = getViewport()

renderer.init()
input.init()

process.stdout.on("resize", () => {
  viewport = getViewport()
})

const loop = createGameLoop(driver, (deltaMs) => {
  const intents = input.poll()

  if (intents.some((intent) => intent.type === "quit")) {
    shutdown()
    return
  }

  pipeline.step(state, { intents, dtMs: deltaMs })
  renderer.draw(buildSnapshot(state, viewport))
})

function shutdown(): void {
  loop.stop()
  input.destroy()
  renderer.destroy()
  process.exit(0)
}

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)

loop.start()
