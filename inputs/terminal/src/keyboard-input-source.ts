import type { InputSource, Intent } from '@campo/engine'
import { intentForChunk } from './key-map.js'

export class TerminalInputSource implements InputSource {
  private queued: Intent[] = []
  private onData = (chunk: Buffer): void => {
    const intent = intentForChunk(chunk.toString('utf8'))
    if (intent) this.queued.push(intent)
  }

  init(): void {
    process.stdin.setRawMode?.(true)
    process.stdin.resume()
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', this.onData)
  }

  poll(): Intent[] {
    const intents = this.queued
    this.queued = []
    return intents
  }

  destroy(): void {
    process.stdin.off('data', this.onData)
    process.stdin.setRawMode?.(false)
    process.stdin.pause()
  }
}
