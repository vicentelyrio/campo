import { addComponent, addEntity, defineQuery, removeEntity } from "bitecs"
import { Growable, Position, Renderable } from "../../components.js"
import { spatialClear, spatialGet, spatialSet } from "../../core/game-state.js"
import type { System } from "../../core/system.js"
import { GlyphCode } from "../../glyphs.js"

export const tillSystem: System = (state, { intents }) => {
  const { playerId, terrain } = state
  for (const intent of intents) {
    if (intent.type !== "till") continue
    terrain.till(Position.x[playerId]!, Position.y[playerId]!)
  }
}

export const plantSystem: System = (state, { intents }) => {
  const { world, playerId, terrain } = state
  for (const intent of intents) {
    if (intent.type !== "plant") continue
    const x = Position.x[playerId]!
    const y = Position.y[playerId]!
    if (!terrain.plant(x, y)) continue

    const crop = addEntity(world)
    addComponent(world, Position, crop)
    addComponent(world, Renderable, crop)
    addComponent(world, Growable, crop)
    Position.x[crop] = x
    Position.y[crop] = y
    Renderable.glyphCode[crop] = GlyphCode.CropSeedling
    Growable.stage[crop] = 0
    Growable.elapsed[crop] = 0
    spatialSet(state, x, y, crop)
  }
}

export const harvestSystem: System = (state, { intents }) => {
  const { world, playerId, terrain, facing } = state
  for (const intent of intents) {
    if (intent.type !== "harvest") continue
    const tx = Position.x[playerId]! + facing.dx
    const ty = Position.y[playerId]! + facing.dy
    // Tile soil state is authoritative: only planted tiles have crop entities
    if (terrain.get(tx, ty)?.soil !== "planted") continue
    const entityId = spatialGet(state, tx, ty)
    if (entityId === -1) continue
    // Growable.stage is a pre-allocated typed array; mature crops have stage >= 2
    if (Growable.stage[entityId]! < 2) continue

    terrain.harvest(tx, ty)
    spatialClear(state, tx, ty)
    removeEntity(world, entityId)
  }
}

const growableQuery = defineQuery([Growable, Renderable])

// ms to advance each stage: seedling→growing, growing→mature
const STAGE_DURATION_MS = [5_000, 10_000]
const STAGE_GLYPHS = [GlyphCode.CropGrowing, GlyphCode.CropMature]

export const growthSystem: System = (state, { dtMs }) => {
  const ids = growableQuery(state.world)
  for (const id of ids) {
    const stage = Growable.stage[id]!
    if (stage >= STAGE_GLYPHS.length) continue
    Growable.elapsed[id]! += dtMs
    if (Growable.elapsed[id]! >= STAGE_DURATION_MS[stage]!) {
      Growable.elapsed[id] = 0
      Growable.stage[id] = stage + 1
      Renderable.glyphCode[id] = STAGE_GLYPHS[stage]!
    }
  }
}
