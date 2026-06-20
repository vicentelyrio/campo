import { createGameLoop, createDemoWorld, buildSnapshot, Position } from '@campo/engine'
import { TerminalRenderer } from '@campo/terminal-renderer'
import { TerminalInputSource } from '@campo/terminal-input'
import { createNodeLoopDriver } from './loop-driver.js'
import { getTerminalSize } from './terminal-size.js'

const { cols, rows } = getTerminalSize()
const { world, terrain, playerId } = createDemoWorld(cols, rows - 1)
const renderer = new TerminalRenderer()
const input = new TerminalInputSource()
const driver = createNodeLoopDriver()

renderer.init()
input.init()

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
      if (terrain.get(nx, ny)) {
        Position.x[playerId] = nx
        Position.y[playerId] = ny
      }
    }
    if (intent.type === 'till') {
      terrain.till(Position.x[playerId]!, Position.y[playerId]!)
    }
  }

  renderer.draw(buildSnapshot(world, terrain))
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
