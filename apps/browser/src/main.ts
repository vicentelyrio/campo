import { KeyboardInputSource } from '@campo/browser-input'
import { CanvasRenderer } from '@campo/browser-renderer'
import {
  buildSnapshot,
  createGameLoop,
  createGamePipeline,
  createInitialState,
} from '@campo/engine'
import { fitCanvasToContainer, onContainerResize } from './canvas-size.js'
import { createBrowserLoopDriver } from './loop-driver.js'

const CELL_WIDTH = 14
const CELL_HEIGHT = 20

function getCanvas(): HTMLCanvasElement {
  const el = document.querySelector<HTMLCanvasElement>('#game')
  if (!el) throw new Error('browser-app: #game canvas not found')
  return el
}

const canvas = getCanvas()
const state = createInitialState()
const pipeline = createGamePipeline()

const renderer = new CanvasRenderer(canvas)
const input = new KeyboardInputSource()
const driver = createBrowserLoopDriver()

function getViewport() {
  const { width, height } = fitCanvasToContainer(canvas)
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

  if (intents.some((intent) => intent.type === 'quit')) {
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

window.addEventListener('beforeunload', shutdown)

loop.start()
