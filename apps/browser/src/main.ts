import { createGameWorld, createGameLoop } from '@campo/engine'
import { CanvasRenderer } from '@campo/browser-renderer'
import { KeyboardInputSource } from '@campo/browser-input'
import { createBrowserLoopDriver } from './loop-driver.js'

const canvas = document.querySelector<HTMLCanvasElement>('#game')
if (!canvas) throw new Error('browser-app: #game canvas not found')

const world = createGameWorld()
const renderer = new CanvasRenderer(canvas)
const input = new KeyboardInputSource()
const driver = createBrowserLoopDriver()

renderer.init()
input.init()

let running = true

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
  if (!running) return
  running = false
  loop.stop()
  input.destroy()
  renderer.destroy()
}

window.addEventListener('beforeunload', shutdown)

loop.start()
