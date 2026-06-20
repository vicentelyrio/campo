import type { Intent, InputSource } from '@campo/engine'

const KEY_MAP: Record<string, Intent> = {
  '\u001b[A': 'MoveUp',
  '\u001b[B': 'MoveDown',
  '\u001b[C': 'MoveRight',
  '\u001b[D': 'MoveLeft',
  w: 'MoveUp',
  s: 'MoveDown',
  a: 'MoveLeft',
  d: 'MoveRight',
  e: 'Interact',
  t: 'Till',
}

export class TerminalInputSource implements InputSource {
  private pending: Intent[] = []

  constructor(private readonly stdin: NodeJS.ReadStream = process.stdin) {
    this.stdin.setRawMode?.(true)
    this.stdin.resume()
    this.stdin.setEncoding('utf8')
    this.stdin.on('data', this.handleData)
  }

  private handleData = (chunk: string): void => {
    const intent = KEY_MAP[chunk]
    if (intent) this.pending.push(intent)
  }

  poll(): Intent[] {
    const intents = this.pending
    this.pending = []
    return intents
  }

  destroy(): void {
    this.stdin.off('data', this.handleData)
    this.stdin.setRawMode?.(false)
  }
}
