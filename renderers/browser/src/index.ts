import type { Cell, RenderEntity, Renderer } from "@campo/engine"

export class CanvasRenderer implements Renderer {
  // Implementation comes next — Canvas 2D context, monospace glyph drawing.
  init(_width: number, _height: number): void {}
  draw(_grid: Cell[][], _entities: RenderEntity[]): void {}
  destroy(): void {}
}
