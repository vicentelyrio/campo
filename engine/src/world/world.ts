import { createWorld } from 'bitecs'

export type World = Record<string, never>

export function createGameWorld(): World {
  return createWorld() as World
}
