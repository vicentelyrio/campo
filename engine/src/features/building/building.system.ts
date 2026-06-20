import { addComponent, addEntity, defineQuery, removeComponent } from "bitecs"
import { Building, Construction, Position, Renderable } from "../../components.js"
import { spatialGet, spatialSet } from "../../core/game-state.js"
import type { System } from "../../core/system.js"
import { GlyphCode } from "../../glyphs.js"

const BUILD_TIME_MS = 5_000

const constructionQuery = defineQuery([Construction, Position])

export const buildSystem: System = (state, { intents, dtMs }) => {
  const { world, playerId, terrain, facing } = state

  // Place a new construction site at the facing tile
  for (const intent of intents) {
    if (intent.type !== "build") continue
    const tx = Position.x[playerId]! + facing.dx
    const ty = Position.y[playerId]! + facing.dy
    if (!terrain.isWalkable(tx, ty) || spatialGet(state, tx, ty) !== -1) continue

    const site = addEntity(world)
    addComponent(world, Position, site)
    addComponent(world, Renderable, site)
    addComponent(world, Construction, site)
    Position.x[site] = tx
    Position.y[site] = ty
    Renderable.glyphCode[site] = GlyphCode.ConstructionSite
    Construction.progress[site] = 0
    Construction.required[site] = BUILD_TIME_MS
    spatialSet(state, tx, ty, site)
  }

  // Advance all in-progress construction; promote when complete
  for (const id of constructionQuery(world)) {
    Construction.progress[id]! += dtMs
    if (Construction.progress[id]! < Construction.required[id]!) continue

    // In-place promotion: swap component, update glyph — spatial entry stays valid
    removeComponent(world, Construction, id)
    addComponent(world, Building, id)
    Renderable.glyphCode[id] = GlyphCode.House
  }
}
