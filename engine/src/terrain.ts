import type { Cell } from './contracts.js'

export type SoilState = 'untilled' | 'tilled' | 'planted'

export interface TerrainTile {
  soil: SoilState
  cropGlyph?: string // set once planted, cleared on harvest
}

export class Terrain {
  private tiles: TerrainTile[][]

  constructor(
    public readonly width: number,
    public readonly height: number,
  ) {
    this.tiles = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => ({ soil: 'untilled' as const })),
    )
  }

  get(x: number, y: number): TerrainTile | undefined {
    return this.tiles[y]?.[x]
  }

  till(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.soil === 'untilled') tile.soil = 'tilled'
  }

  plant(x: number, y: number, cropGlyph: string): void {
    const tile = this.get(x, y)
    if (tile && tile.soil === 'tilled') {
      tile.soil = 'planted'
      tile.cropGlyph = cropGlyph
    }
  }

  toCell(tile: TerrainTile): Cell {
    if (tile.soil === 'planted' && tile.cropGlyph) {
      return { glyph: tile.cropGlyph, fg: '#4ade80' }
    }
    if (tile.soil === 'tilled') {
      return { glyph: '.', fg: '#92400e' }
    }
    return { glyph: ' ', fg: '#365314' }
  }
}
