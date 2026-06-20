import { createGameLoop, createDemoWorld, buildSnapshot, Position } from '@campo/engine'
import { CanvasRenderer } from '@campo/browser-renderer'
import { KeyboardInputSource } from '@campo/browser-input'
import { createBrowserLoopDriver } from './loop-driver.js'
import { fitCanvasToContainer, onContainerResize } from './canvas-size.js'

const CELL_WIDTH = 14
const CELL_HEIGHT = 20

const canvas = document.querySelector<HTMLCanvasElement>('#game')
if (!canvas) throw new Error('browser-app: #game canvas not found')

const { world, terrain, playerId } = createDemoWorld()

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

const loop = createGameLoop(driver, () => {
  const intents = input.poll()

  for (const intent of intents) {
    if (intent.type === 'quit') {
      shutdown()
      return
    }
    if (intent.type === 'move') {
      const nx = Position.x[playerId]! + intent.dx
      const ny = Position.y[playerId]! + intent.dy
      if (terrain.isWalkable(nx, ny)) {
        Position.x[playerId] = nx
        Position.y[playerId] = ny
      }
    }
    if (intent.type === 'till') {
      terrain.till(Position.x[playerId]!, Position.y[playerId]!)
    }
  }

  renderer.draw(buildSnapshot(world, terrain, viewport, Position.x[playerId]!, Position.y[playerId]!))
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
