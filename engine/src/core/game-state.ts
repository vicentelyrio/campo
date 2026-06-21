import type { Terrain, World } from '@world'

export interface GameState {
  world: World
  terrain: Terrain
  playerId: number
  /** Elapsed simulation ticks. Advanced once per pipeline.step(). */
  tick: number
  /** Flat spatial index: spatial[y * terrain.width + x] = entityId, or -1 if empty. */
  spatial: Int32Array
  /** Direction the player last moved (or tried to move). Used by action systems. */
  facing: { dx: number; dy: number }
  /** World seed — pass to createInitialState to reproduce this world. */
  seed: number
}

export const WORLD_WIDTH = 100
export const WORLD_HEIGHT = 100

export function spatialGet(state: GameState, x: number, y: number): number {
  return state.spatial[y * state.terrain.width + x] ?? -1
}

export function spatialSet(
  state: GameState,
  x: number,
  y: number,
  entityId: number,
): void {
  state.spatial[y * state.terrain.width + x] = entityId
}

export function spatialClear(state: GameState, x: number, y: number): void {
  state.spatial[y * state.terrain.width + x] = -1
}
