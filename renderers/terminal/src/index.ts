import type { Cell, RenderEntity, Renderer } from '@campo/engine'

export class TerminalRenderer implements Renderer {
  init(_width: number, _height: number): void {
    process.stdout.write('\x1b[?25l') // hide cursor
  }

  draw(_grid: Cell[][], _entities: RenderEntity[]): void {
    // Implementation comes next — cursor-home + redraw-in-place via ANSI.
  }

  destroy(): void {
    process.stdout.write('\x1b[?25h') // show cursor
  }
}
