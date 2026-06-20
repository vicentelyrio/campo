import type { Intent } from '@campo/engine'

// Raw stdin gives us byte sequences, not key codes — map the common ones
const KEY_INTENTS: Record<string, Intent> = {
  w: { type: 'move', dx: 0, dy: -1 },
  s: { type: 'move', dx: 0, dy: 1 },
  a: { type: 'move', dx: -1, dy: 0 },
  d: { type: 'move', dx: 1, dy: 0 },
  t: { type: 'till' },
  p: { type: 'plant' },
  c: { type: 'chop' },
  h: { type: 'harvest' },
  b: { type: 'build' },
}

// Arrow keys arrive as multi-byte ANSI escape sequences, not single chars
const ARROW_INTENTS: Record<string, Intent> = {
  '\x1b[A': { type: 'move', dx: 0, dy: -1 },
  '\x1b[B': { type: 'move', dx: 0, dy: 1 },
  '\x1b[C': { type: 'move', dx: 1, dy: 0 },
  '\x1b[D': { type: 'move', dx: -1, dy: 0 },
}

const QUIT_CHARS = new Set(['\x1b', '\x03']) // Escape, Ctrl+C

export function intentForChunk(chunk: string): Intent | undefined {
  if (ARROW_INTENTS[chunk]) return ARROW_INTENTS[chunk]
  if (KEY_INTENTS[chunk]) return KEY_INTENTS[chunk]
  if (QUIT_CHARS.has(chunk)) return { type: 'quit' }
  return undefined
}
