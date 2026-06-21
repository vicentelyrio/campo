import { addComponent, addEntity } from 'bitecs'
import { Position, Renderable } from '@core'
import { Choppable, Health } from '@features/trees'
import { GlyphCode, Terrain, TerrainTypes, type World } from '@world'

/**
 * Fills a Width×Height noise map from the RNG, then applies a 3×3 box blur
 * to produce smooth, blob-like terrain distribution.
 */
function generateNoise(
  width: number,
  height: number,
  rng: () => number,
): Float32Array {
  const raw = new Float32Array(width * height)
  for (let i = 0; i < raw.length; i++) raw[i] = rng()

  const smoothed = new Float32Array(width * height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0,
        count = 0
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx,
            ny = y + dy
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            sum += raw[ny * width + nx] ?? 0
            count++
          }
        }
      }
      smoothed[y * width + x] = sum / count
    }
  }
  return smoothed
}

export function generateWorld(
  world: World,
  width: number,
  height: number,
  rng: () => number,
): { terrain: Terrain; spatial: Int32Array } {
  const terrain = new Terrain(width, height)
  const spatial = new Int32Array(width * height).fill(-1)

  // Stage 1: Noise → tile types
  const noise = generateNoise(width, height, rng)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const val = noise[y * width + x] ?? 0
      const tile = terrain.get(x, y)
      if (!tile) continue
      if (val > 0.62) tile.type = TerrainTypes.tree
      else if (val < 0.32) tile.type = TerrainTypes.water
    }
  }

  // Stage 2: Guaranteed walkable clearing at spawn (centre of the map)
  const cx = Math.floor(width / 2)
  const cy = Math.floor(height / 2)
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const tile = terrain.get(cx + dx, cy + dy)
      if (tile) tile.type = TerrainTypes.grass
    }
  }

  // Stage 3: Promote every tree tile to an entity (Health + Choppable)
  // so it participates in the spatial index and can be acted on by systems.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (terrain.get(x, y)?.type !== TerrainTypes.tree) continue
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

  return { terrain, spatial }
}
