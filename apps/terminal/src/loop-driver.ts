import type { LoopDriver } from '@campo/engine'

export function createNodeLoopDriver(): LoopDriver {
  return {
    now(): number {
      return performance.now()
    },
    schedule(callback: () => void): void {
      // setImmediate keeps the loop running as fast as the event loop allows;
      // the engine's own fixed-timestep accumulator handles pacing
      setImmediate(callback)
    },
  }
}
