import type { Intent, InputSource } from '@campo/engine'

const KEY_MAP: Record<string, Intent> = {
  ArrowUp: 'MoveUp',
  ArrowDown: 'MoveDown',
  ArrowLeft: 'MoveLeft',
  ArrowRight: 'MoveRight',
  w: 'MoveUp',
  s: 'MoveDown',
  a: 'MoveLeft',
  d: 'MoveRight',
  e: 'Interact',
  t: 'Till',
}

export class KeyboardInputSource implements InputSource {
  private pending: Intent[] = []

  constructor(private readonly target: Window = window) {
    this.target.addEventListener('keydown', this.handleKeyDown)
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    const intent = KEY_MAP[event.key]
    if (intent) this.pending.push(intent)
  }

  poll(): Intent[] {
    const intents = this.pending
    this.pending = []
    return intents
  }

  destroy(): void {
    this.target.removeEventListener('keydown', this.handleKeyDown)
  }
}
