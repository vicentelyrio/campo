import { TerminalInputSource } from "@campo/terminal-input"
import { TerminalRenderer } from "@campo/terminal-renderer"

const renderer = new TerminalRenderer()
const inputSource = new TerminalInputSource()

renderer.init(40, 20)

function frame(): void {
  const _intents = inputSource.poll()
  // engine.tick(intents) goes here once the engine loop exists
  renderer.draw([], [])
  setTimeout(frame, 1000 / 20)
}

frame()
