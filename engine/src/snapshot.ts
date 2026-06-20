import { defineQuery } from 'bitecs'
import type { World } from './world.js'
import { Position, Renderable } from './components.js'
import { Terrain } from './terrain.js'
import { glyphFor } from './glyphs.js'
import type { FrameSnapshot, RenderEntity } from './contracts.js'

const renderableQuery = defineQuery([Position, Renderable])

export function buildSnapshot(world: World, terrain: Terrain): FrameSnapshot {
  const grid = Array.from({ length: terrain.height }, (_, y) =>
    Array.from({ length: terrain.width }, (_, x) => {
      const tile = terrain.get(x, y)
      return tile ? terrain.toCell(tile) : { glyph: ' ' }
    }),
  )

  const entityIds = renderableQuery(world)
  const entities: RenderEntity[] = entityIds.map((id) => {
    const glyphCode = Renderable.glyphCode[id] as number
    const def = glyphFor(glyphCode)
    return {
      id,
      x: Position.x[id] ?? 0,
      y: Position.y[id] ?? 0,
      glyph: def.glyph,
      fg: def.fg,
    }
  })

  return { grid, entities }
}
