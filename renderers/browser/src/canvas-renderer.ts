import type { Cell, FrameSnapshot, RenderEntity, Renderer } from '@campo/engine'

const CELL_WIDTH = 14
const CELL_HEIGHT = 20
const FONT = `${CELL_HEIGHT - 4}px monospace`

export class CanvasRenderer implements Renderer {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('CanvasRenderer: could not acquire 2d context')
    this.ctx = ctx
  }

  init(): void {
    this.ctx.font = FONT
    this.ctx.textBaseline = 'top'
  }

  draw(snapshot: FrameSnapshot): void {
    const { ctx } = this
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    snapshot.grid.forEach((row, y) => {
      row.forEach((cell, x) => {
        this.drawCell(cell, x, y)
      })
    })

    for (const entity of snapshot.entities) {
      this.drawEntity(entity)
    }
  }

  destroy(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
  }

  private drawCell(cell: Cell, x: number, y: number): void {
    const { ctx } = this
    if (cell.bg) {
      ctx.fillStyle = cell.bg
      ctx.fillRect(x * CELL_WIDTH, y * CELL_HEIGHT, CELL_WIDTH, CELL_HEIGHT)
    }
    ctx.fillStyle = cell.fg ?? '#ffffff'
    ctx.fillText(cell.glyph, x * CELL_WIDTH, y * CELL_HEIGHT)
  }

  private drawEntity(entity: RenderEntity): void {
    const { ctx } = this
    ctx.fillStyle = entity.fg ?? '#ffffff'
    ctx.fillText(entity.glyph, entity.x * CELL_WIDTH, entity.y * CELL_HEIGHT)
  }
}
