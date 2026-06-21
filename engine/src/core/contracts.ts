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

export type Intent =
  | { type: 'move'; dx: number; dy: number }
  | { type: 'till' }
  | { type: 'plant' }
  | { type: 'chop' }
  | { type: 'harvest' }
  | { type: 'build' }
  | { type: 'quit' }

export interface InputSource {
  init(): void
  poll(): Intent[]
  destroy(): void
}

export interface LoopDriver {
  now(): number
  schedule(callback: () => void): void
}
