import type { LoopDriver } from './contracts.js'

const TICK_MS = 1000 / 20 // 20 ticks/sec, arbitrary for now

export interface GameLoop {
  start(): void
  stop(): void
}

export function createGameLoop(
  driver: LoopDriver,
  onTick: (deltaMs: number) => void,
): GameLoop {
  let running = false
  let lastTime = 0
  let accumulator = 0

  function frame() {
    if (!running) return
    const now = driver.now()
    accumulator += now - lastTime
    lastTime = now

    while (accumulator >= TICK_MS) {
      onTick(TICK_MS)
      accumulator -= TICK_MS
    }

    driver.schedule(frame)
  }

  return {
    start() {
      running = true
      lastTime = driver.now()
      driver.schedule(frame)
    },
    stop() {
      running = false
    },
  }
}
