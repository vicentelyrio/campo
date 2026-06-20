import { CanvasRenderer } from '@campo/browser-renderer'
import { KeyboardInputSource } from '@campo/browser-input'

const renderer = new CanvasRenderer()
const inputSource = new KeyboardInputSource()

renderer.init(40, 20)

function frame(): void {
  const intents = inputSource.poll()
  // engine.tick(intents) goes here once the engine loop exists
  renderer.draw([], [])
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)
