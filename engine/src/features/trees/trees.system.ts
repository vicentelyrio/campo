import { addComponent, addEntity, removeEntity } from "bitecs"
import { Health, Position, Renderable } from "../../components.js"
import { spatialClear, spatialGet } from "../../core/game-state.js"
import type { System } from "../../core/system.js"
import { GlyphCode } from "../../glyphs.js"

export const chopSystem: System = (state, { intents }) => {
  const { world, playerId, terrain, facing } = state
  for (const intent of intents) {
    if (intent.type !== "chop") continue
    const tx = Position.x[playerId]! + facing.dx
    const ty = Position.y[playerId]! + facing.dy
    // Tile type is authoritative: only tree tiles have choppable entities
    if (terrain.get(tx, ty)?.type !== "tree") continue
    const entityId = spatialGet(state, tx, ty)
    if (entityId === -1) continue

    Health.hp[entityId]!--
    if (Health.hp[entityId]! > 0) continue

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
