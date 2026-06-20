import { createPipeline, type Pipeline } from "./core/system.js"
import { buildSystem } from "./features/building/building.system.js"
import { growthSystem, harvestSystem, plantSystem, tillSystem } from "./features/farming/farming.system.js"
import { movementSystem } from "./features/movement/movement.system.js"
import { chopSystem } from "./features/trees/trees.system.js"

export function createGamePipeline(): Pipeline {
  return createPipeline([
    movementSystem,
    tillSystem,
    plantSystem,
    harvestSystem,
    chopSystem,
    buildSystem,
    growthSystem,
  ])
}
