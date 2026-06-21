import type { FrameSnapshot, Renderer } from '@campo/engine'
import {
  clearScreen,
  cursorTo,
  fgColor,
  hideCursor,
  resetColor,
  showCursor,
} from './ansi.js'

export class TerminalRenderer implements Renderer {
  init(): void {
    process.stdout.write(hideCursor())
    process.stdout.write(clearScreen())
  }

  draw(snapshot: FrameSnapshot): void {
    let out = cursorTo(0, 0)

    snapshot.grid.forEach((row, y) => {
      out += cursorTo(0, y)
      for (const cell of row) {
        out += cell.fg ? fgColor(cell.fg) : ''
        out += cell.glyph
      }
      out += resetColor()
    })

    for (const entity of snapshot.entities) {
      out += cursorTo(entity.x, entity.y)
      out += entity.fg ? fgColor(entity.fg) : ''
      out += entity.glyph
      out += resetColor()
    }

    process.stdout.write(out)
  }

  destroy(): void {
    process.stdout.write(showCursor())
  }
}
