export interface Cell {
  glyph: string
  fg?: string
  bg?: string
}

export interface RenderEntity {
  id: number
  x: number
  y: number
  glyph: string
  fg?: string
}

export interface FrameSnapshot {
  grid: Cell[][]
  entities: RenderEntity[]
}

export interface Renderer {
  init(): void
  draw(snapshot: FrameSnapshot): void
  destroy(): void
}

export const Actions = {
  move: 'move',
  till: 'till',
  plant: 'plant',
  chop: 'chop',
  harvest: 'harvest',
  build: 'build',
  quit: 'quit',
} as const

export type ActionType = typeof Actions[keyof typeof Actions]

export type Intent =
  | { type: typeof Actions.move; dx: number; dy: number }
  | { type: Exclude<ActionType, typeof Actions.move> }

export interface InputSource {
  init(): void
  poll(): Intent[]
  destroy(): void
}

export interface LoopDriver {
  now(): number
  schedule(callback: () => void): void
}
