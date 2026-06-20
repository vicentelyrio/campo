import { KeyboardInputSource } from "@campo/browser-input"
import { CanvasRenderer } from "@campo/browser-renderer"

const renderer = new CanvasRenderer()
const inputSource = new KeyboardInputSource()

renderer.init(40, 20)

function frame(): void {
  const _intents = inputSource.poll()
  // engine.tick(intents) goes here once the engine loop exists
  renderer.draw([], [])
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)
