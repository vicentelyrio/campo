import type { InputSource, Intent } from '@campo/engine'
import { oneShotIntentFor, moveDeltaFor } from './key-map.js'

export class KeyboardInputSource implements InputSource {
  private heldMoveKeys = new Set<string>()
  private queuedOneShots: Intent[] = []

  private onKeyDown = (e: KeyboardEvent): void => {
    if (moveDeltaFor(e.code)) {
      this.heldMoveKeys.add(e.code)
      return
    }
    const oneShot = oneShotIntentFor(e.code)
    if (oneShot) this.queuedOneShots.push(oneShot)
  }

  private onKeyUp = (e: KeyboardEvent): void => {
    this.heldMoveKeys.delete(e.code)
  }

  private onBlur = (): void => {
    this.heldMoveKeys.clear()
  }

  init(): void {
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('blur', this.onBlur)
  }

  poll(): Intent[] {
    const intents: Intent[] = [...this.queuedOneShots]
    this.queuedOneShots = []

    // Resolve currently-held movement keys into a single combined delta
    let dx = 0
    let dy = 0
    for (const code of this.heldMoveKeys) {
      const delta = moveDeltaFor(code)
      if (delta) {
        dx += delta.dx
        dy += delta.dy
      }
    }
    if (dx !== 0 || dy !== 0) {
      intents.push({ type: 'move', dx, dy })
    }

    return intents
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('blur', this.onBlur)
    this.heldMoveKeys.clear()
    this.queuedOneShots = []
  }
}
