import { createWorld } from 'bitecs'

export interface World {}

export function createGameWorld(): World {
  return createWorld() as World
}
