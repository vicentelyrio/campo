import type { InputSource, Intent } from '@campo/engine'
import { intentForChunk } from './key-map.js'

const REPEAT_INTERVAL_MS = 150

export class TerminalInputSource implements InputSource {
  private queuedOneShots: Intent[] = []
  // Raw stdin can deliver several repeated move chars between polls; we keep
  // only the most recent direction and rate-limit emission to REPEAT_INTERVAL_MS.
  private pendingMove: Intent | null = null
  private lastMoveAt = 0

  private onData = (chunk: Buffer): void => {
    const intent = intentForChunk(chunk.toString('utf8'))
    if (!intent) return
    if (intent.type === 'move') this.pendingMove = intent
    else this.queuedOneShots.push(intent)
  }

  init(): void {
    process.stdin.setRawMode?.(true)
    process.stdin.resume()
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', this.onData)
  }

  poll(): Intent[] {
    const now = Date.now()
    const intents = [...this.queuedOneShots]
    this.queuedOneShots = []

    if (this.pendingMove && now - this.lastMoveAt >= REPEAT_INTERVAL_MS) {
      intents.push(this.pendingMove)
      this.lastMoveAt = now
    }
    this.pendingMove = null

    return intents
  }

  destroy(): void {
    process.stdin.off('data', this.onData)
    process.stdin.setRawMode?.(false)
    process.stdin.pause()
  }
}
