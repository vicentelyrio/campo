import { createGameWorld, createGameLoop } from '@campo/engine'
import { TerminalRenderer } from '@campo/terminal-renderer'
import { TerminalInputSource } from '@campo/terminal-input'
import { createNodeLoopDriver } from './loop-driver.js'

const world = createGameWorld()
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
    // ECS input systems will consume the rest of these once they exist
  }

  // Placeholder snapshot until the engine produces real frames
  renderer.draw({ grid: [], entities: [] })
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
