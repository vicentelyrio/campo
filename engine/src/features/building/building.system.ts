import { addComponent, addEntity, defineQuery, removeComponent } from 'bitecs'
import {
  Actions,
  Position,
  Renderable,
  type System,
  spatialGet,
  spatialSet,
} from '@core'
import { GlyphCode } from '@world'
import { Building, Construction } from './building.components'

const BUILD_TIME_MS = 5_000

const constructionQuery = defineQuery([Construction, Position])

export const buildSystem: System = (state, { intents, dtMs }) => {
  const { world, playerId, terrain, facing } = state

  // Place a new construction site at the facing tile
  for (const intent of intents) {
    if (intent.type !== Actions.build) continue
    const tx = (Position.x[playerId] ?? 0) + facing.dx
    const ty = (Position.y[playerId] ?? 0) + facing.dy
    if (!terrain.isWalkable(tx, ty) || spatialGet(state, tx, ty) !== -1)
      continue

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
    Construction.progress[id] = (Construction.progress[id] ?? 0) + dtMs
    if ((Construction.progress[id] ?? 0) < (Construction.required[id] ?? 0))
      continue

    // In-place promotion: swap component, update glyph — spatial entry stays valid
    removeComponent(world, Construction, id)
    addComponent(world, Building, id)
    Renderable.glyphCode[id] = GlyphCode.House
  }
}
