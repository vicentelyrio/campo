import { addComponent, addEntity } from "bitecs"
import { Choppable, Health, Position, Renderable } from "../components.js"
import { GlyphCode } from "../glyphs.js"
import { Terrain } from "../terrain.js"
import { createGameWorld, type World } from "../world.js"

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
}

export const WORLD_WIDTH = 100
export const WORLD_HEIGHT = 100

export function createInitialState(
  width = WORLD_WIDTH,
  height = WORLD_HEIGHT,
): GameState {
  const world = createGameWorld()
  const terrain = new Terrain(width, height)
  const spatial = new Int32Array(width * height).fill(-1)

  const playerId = addEntity(world)
  addComponent(world, Position, playerId)
  addComponent(world, Renderable, playerId)
  Position.x[playerId] = Math.floor(width / 2)
  Position.y[playerId] = Math.floor(height / 2)
  Renderable.glyphCode[playerId] = GlyphCode.Player

  // Promote every tree tile to an entity so it can have Health and participate
  // in the spatial index for lookup by chopSystem.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (terrain.get(x, y)?.type !== 'tree') continue
      const tree = addEntity(world)
      addComponent(world, Position, tree)
      addComponent(world, Renderable, tree)
      addComponent(world, Health, tree)
      addComponent(world, Choppable, tree)
      Position.x[tree] = x
      Position.y[tree] = y
      Renderable.glyphCode[tree] = GlyphCode.Tree
      Health.hp[tree] = 3
      Health.maxHp[tree] = 3
      spatial[y * width + x] = tree
    }
  }

  return { world, terrain, playerId, tick: 0, spatial, facing: { dx: 0, dy: 1 } }
}

export function spatialGet(state: GameState, x: number, y: number): number {
  return state.spatial[y * state.terrain.width + x] ?? -1
}

export function spatialSet(state: GameState, x: number, y: number, entityId: number): void {
  state.spatial[y * state.terrain.width + x] = entityId
}

export function spatialClear(state: GameState, x: number, y: number): void {
  state.spatial[y * state.terrain.width + x] = -1
}
