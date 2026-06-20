import type { LoopDriver } from '@campo/engine'

export function createBrowserLoopDriver(): LoopDriver {
  return {
    now(): number {
      return performance.now()
    },
    schedule(callback: () => void): void {
      requestAnimationFrame(callback)
    },
  }
}
