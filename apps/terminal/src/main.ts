import { createGameLoop, createDemoWorld, buildSnapshot, Position } from '@campo/engine'
import { TerminalRenderer } from '@campo/terminal-renderer'
import { TerminalInputSource } from '@campo/terminal-input'
import { createNodeLoopDriver } from './loop-driver.js'
import { getTerminalSize } from './terminal-size.js'

const { world, terrain, playerId } = createDemoWorld()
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

process.stdout.on('resize', () => {
  viewport = getViewport()
})

const loop = createGameLoop(driver, (deltaMs) => {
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

function shutdown(): void {
  loop.stop()
  input.destroy()
  renderer.destroy()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

loop.start()
