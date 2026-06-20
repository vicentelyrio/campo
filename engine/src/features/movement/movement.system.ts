import { Position } from "../../components.js"
import { spatialGet } from "../../core/game-state.js"
import type { System } from "../../core/system.js"

export const movementSystem: System = (state, { intents }) => {
  const { playerId, terrain } = state
  for (const intent of intents) {
    if (intent.type !== "move") continue
    // Update facing even when blocked — the player turns to face the direction
    state.facing.dx = intent.dx
    state.facing.dy = intent.dy
    const nx = Position.x[playerId]! + intent.dx
    const ny = Position.y[playerId]! + intent.dy
    if (terrain.isWalkable(nx, ny) && spatialGet(state, nx, ny) === -1) {
      Position.x[playerId] = nx
      Position.y[playerId] = ny
    }
  }
}
