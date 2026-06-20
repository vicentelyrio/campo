import type { Intent } from "../contracts.js"
import type { GameState } from "./game-state.js"

/** Per-tick inputs handed to every system. Transient — not stored on state. */
export interface TickContext {
  /** Intents collected from the InputSource this tick. */
  intents: Intent[]
  /** Milliseconds this tick represents (fixed timestep from the loop). */
  dtMs: number
}

/**
 * A system is pure behavior: it reads/writes GameState and reacts to the
 * tick context. Systems never own state — it all lives in GameState.
 */
export type System = (state: GameState, ctx: TickContext) => void

export interface Pipeline {
  /** Runs every system in registration order, then advances the clock. */
  step(state: GameState, ctx: TickContext): void
}

/**
 * Composes systems into an ordered pipeline. Order is significant — input
 * application should run before simulation, which runs before cleanup.
 */
export function createPipeline(systems: System[]): Pipeline {
  return {
    step(state, ctx) {
      for (const system of systems) {
        system(state, ctx)
      }
      state.tick++
    },
  }
}
