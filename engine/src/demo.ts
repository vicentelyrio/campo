import { addEntity, addComponent } from 'bitecs'
import { createGameWorld, type World } from './world.js'
import { Position, Renderable } from './components.js'
import { GlyphCode } from './glyphs.js'
import { Terrain } from './terrain.js'

export interface DemoWorld {
  world: World
  terrain: Terrain
  playerId: number
}

export const WORLD_WIDTH = 100
export const WORLD_HEIGHT = 100

export function createDemoWorld(width = WORLD_WIDTH, height = WORLD_HEIGHT): DemoWorld {
  const world = createGameWorld()
  const terrain = new Terrain(width, height)

  const playerId = addEntity(world)
  addComponent(world, Position, playerId)
  addComponent(world, Renderable, playerId)

  Position.x[playerId] = Math.floor(width / 2)
  Position.y[playerId] = Math.floor(height / 2)
  Renderable.glyphCode[playerId] = GlyphCode.Player

  return { world, terrain, playerId }
}
