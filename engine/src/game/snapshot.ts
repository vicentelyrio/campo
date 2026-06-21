import { defineQuery } from 'bitecs'
import {
  type FrameSnapshot,
  type GameState,
  Position,
  Renderable,
  type RenderEntity,
} from '@core'
import { glyphFor } from '@world'

const renderableQuery = defineQuery([Position, Renderable])

export function buildSnapshot(
  state: GameState,
  viewport: { cols: number; rows: number },
): FrameSnapshot {
  const { world, terrain, playerId } = state
  const playerX = Position.x[playerId] ?? 0
  const playerY = Position.y[playerId] ?? 0

  const camX = playerX - Math.floor(viewport.cols / 2)
  const camY = playerY - Math.floor(viewport.rows / 2)

  const grid = Array.from({ length: viewport.rows }, (_, vy) =>
    Array.from({ length: viewport.cols }, (_, vx) => {
      const tile = terrain.get(vx + camX, vy + camY)
      return tile ? terrain.toCell(tile) : { glyph: ' ' }
    }),
  )

  const entityIds = renderableQuery(world)
  const entities: RenderEntity[] = []
  for (const id of entityIds) {
    const wx = Position.x[id] ?? 0
    const wy = Position.y[id] ?? 0
    const vx = wx - camX
    const vy = wy - camY
    if (vx >= 0 && vx < viewport.cols && vy >= 0 && vy < viewport.rows) {
      const glyphCode = Renderable.glyphCode[id] as number
      const def = glyphFor(glyphCode)
      entities.push({ id, x: vx, y: vy, glyph: def.glyph, fg: def.fg })
    }
  }

  return { grid, entities }
}
