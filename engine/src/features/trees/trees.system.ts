import { addComponent, addEntity, removeEntity } from 'bitecs'
import {
  Actions,
  Position,
  Renderable,
  type System,
  spatialClear,
  spatialGet,
} from '@core'
import { GlyphCode, TerrainTypes } from '@world'
import { Health } from './trees.components'

export const chopSystem: System = (state, { intents }) => {
  const { world, playerId, terrain, facing } = state
  for (const intent of intents) {
    if (intent.type !== Actions.chop) continue

    const tx = (Position.x[playerId] ?? 0) + facing.dx
    const ty = (Position.y[playerId] ?? 0) + facing.dy

    // Tile type is authoritative: only tree tiles have choppable entities
    if (terrain.get(tx, ty)?.type !== TerrainTypes.tree) continue
    const entityId = spatialGet(state, tx, ty)
    if (entityId === -1) continue

    Health.hp[entityId] = (Health.hp[entityId] ?? 0) - 1
    if ((Health.hp[entityId] ?? 0) > 0) continue

    terrain.chop(tx, ty)
    spatialClear(state, tx, ty)
    removeEntity(world, entityId)

    const wood = addEntity(world)
    addComponent(world, Position, wood)
    addComponent(world, Renderable, wood)
    Position.x[wood] = tx
    Position.y[wood] = ty
    Renderable.glyphCode[wood] = GlyphCode.Wood
  }
}
