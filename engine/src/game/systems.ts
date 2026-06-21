import { createPipeline, type Pipeline } from '@core'
import { buildSystem } from '@features/building'
import {
  growthSystem,
  harvestSystem,
  plantSystem,
  tillSystem,
} from '@features/farming'
import { movementSystem } from '@features/movement'
import { chopSystem } from '@features/trees'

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
