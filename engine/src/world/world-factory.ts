import { addComponent, addEntity } from 'bitecs'
import {
  type GameState,
  mulberry32,
  Position,
  Renderable,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '@core'
import { generateWorld } from '@features/terrain'
import { GlyphCode } from './glyphs'
import { createGameWorld } from './world'

export function createInitialState(
  width = WORLD_WIDTH,
  height = WORLD_HEIGHT,
  seed?: number,
): GameState {
  const worldSeed = seed ?? (Math.random() * 0x100000000) | 0
  const rng = mulberry32(worldSeed)
  const world = createGameWorld()

  // Spawn player first so its entity ID is lowest
  const playerId = addEntity(world)
  addComponent(world, Position, playerId)
  addComponent(world, Renderable, playerId)
  Position.x[playerId] = Math.floor(width / 2)
  Position.y[playerId] = Math.floor(height / 2)
  Renderable.glyphCode[playerId] = GlyphCode.Player

  const { terrain, spatial } = generateWorld(world, width, height, rng)

  return {
    world,
    terrain,
    playerId,
    tick: 0,
    spatial,
    facing: { dx: 0, dy: 1 },
    seed: worldSeed,
  }
}
