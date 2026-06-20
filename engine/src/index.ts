export const VERSION = '0.0.0'

// ECS world, components, and systems will be exported from here.
// Intentionally platform-agnostic: no DOM globals, no Node built-ins.

export interface Cell {
  glyph: string
  colorIdx: number
}

export interface RenderEntity {
  x: number
  y: number
  glyph: string
  colorIdx: number
}

/**
 * Contract every renderer (browser, terminal, future) must implement.
 * Lives in the engine because it's the shared boundary both sides depend on —
 * neither renderer package should depend on the other.
 */
export interface Renderer {
  init(width: number, height: number): void
  draw(grid: Cell[][], entities: RenderEntity[]): void
  destroy(): void
}

/**
 * Abstract player intents — both browser keyboard events and raw terminal
 * stdin bytes get translated down to this same shape before reaching ECS
 * input systems, which never see a platform-specific event type.
 */
export type Intent =
  | 'MoveUp'
  | 'MoveDown'
  | 'MoveLeft'
  | 'MoveRight'
  | 'Interact'
  | 'Till'

export interface InputSource {
  poll(): Intent[]
}
