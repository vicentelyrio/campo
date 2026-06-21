import { Actions, Position, type System, spatialGet } from '@core'

export const movementSystem: System = (state, { intents }) => {
  const { playerId, terrain } = state
  for (const intent of intents) {
    if (intent.type !== Actions.move) continue
    // Update facing even when blocked — the player turns to face the direction
    state.facing.dx = intent.dx
    state.facing.dy = intent.dy
    const nx = (Position.x[playerId] ?? 0) + intent.dx
    const ny = (Position.y[playerId] ?? 0) + intent.dy
    if (terrain.isWalkable(nx, ny) && spatialGet(state, nx, ny) === -1) {
      Position.x[playerId] = nx
      Position.y[playerId] = ny
    }
  }
}
