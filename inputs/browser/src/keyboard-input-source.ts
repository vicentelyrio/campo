import type { InputSource, Intent } from '@campo/engine'
import { moveDeltaFor, oneShotIntentFor } from './key-map.js'

const INITIAL_DELAY_MS = 200
const REPEAT_INTERVAL_MS = 150

interface KeyTiming {
  firstPressAt: number
  lastMoveAt: number
}

export class KeyboardInputSource implements InputSource {
  private heldMoveKeys = new Map<string, KeyTiming>()
  private queuedOneShots: Intent[] = []

  private onKeyDown = (e: KeyboardEvent): void => {
    const delta = moveDeltaFor(e.code)
    if (delta) {
      if (!this.heldMoveKeys.has(e.code)) {
        const now = Date.now()
        this.heldMoveKeys.set(e.code, { firstPressAt: now, lastMoveAt: now })
        // Immediate single step on first press
        this.queuedOneShots.push({ type: 'move', dx: delta.dx, dy: delta.dy })
      }
      // Browser key-repeat fires more keydown events — ignored here;
      // hold-repeat is handled by poll() with our own timing.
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
    const now = Date.now()
    const intents = [...this.queuedOneShots]
    this.queuedOneShots = []

    // Emit at most one combined repeat-move per poll once hold thresholds are met
    let dx = 0,
      dy = 0
    for (const [code, timing] of this.heldMoveKeys) {
      if (
        now - timing.firstPressAt >= INITIAL_DELAY_MS &&
        now - timing.lastMoveAt >= REPEAT_INTERVAL_MS
      ) {
        const delta = moveDeltaFor(code)
        if (!delta) continue
        dx += delta.dx
        dy += delta.dy
        timing.lastMoveAt = now
      }
    }
    if (dx !== 0 || dy !== 0) intents.push({ type: 'move', dx, dy })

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
