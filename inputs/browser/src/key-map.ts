import type { Intent } from '@campo/engine'

// One-shot keys map directly to a fixed Intent
const ONE_SHOT_KEYS: Record<string, Intent> = {
  KeyT: { type: 'till' },
  KeyP: { type: 'plant' },
  KeyC: { type: 'chop' },
  KeyH: { type: 'harvest' },
  KeyB: { type: 'build' },
  Escape: { type: 'quit' },
}

// Movement keys are held state, not one-shot — resolved separately
const MOVE_KEYS: Record<string, { dx: number; dy: number }> = {
  ArrowUp: { dx: 0, dy: -1 },
  ArrowDown: { dx: 0, dy: 1 },
  ArrowLeft: { dx: -1, dy: 0 },
  ArrowRight: { dx: 1, dy: 0 },
  KeyW: { dx: 0, dy: -1 },
  KeyS: { dx: 0, dy: 1 },
  KeyA: { dx: -1, dy: 0 },
  KeyD: { dx: 1, dy: 0 },
}

export function oneShotIntentFor(code: string): Intent | undefined {
  return ONE_SHOT_KEYS[code]
}

export function moveDeltaFor(
  code: string,
): { dx: number; dy: number } | undefined {
  return MOVE_KEYS[code]
}
