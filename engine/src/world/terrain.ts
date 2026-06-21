import type { Cell } from '@core'

export type SoilState = 'untilled' | 'tilled' | 'planted'
export type TerrainType = 'grass' | 'tree' | 'water'

export interface TerrainTile {
  type: TerrainType
  soil: SoilState
}

export class Terrain {
  private tiles: TerrainTile[][]

  constructor(
    public readonly width: number,
    public readonly height: number,
  ) {
    this.tiles = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => ({
        type: 'grass' as TerrainType,
        soil: 'untilled' as SoilState,
      })),
    )
  }

  get(x: number, y: number): TerrainTile | undefined {
    return this.tiles[y]?.[x]
  }

  isWalkable(x: number, y: number): boolean {
    const tile = this.get(x, y)
    return tile !== undefined && tile.type === 'grass'
  }

  till(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.type === 'grass' && tile.soil === 'untilled')
      tile.soil = 'tilled'
  }

  harvest(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.soil === 'planted') tile.soil = 'tilled'
  }

  chop(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.type === 'tree') tile.type = 'grass'
  }

  plant(x: number, y: number): boolean {
    const tile = this.get(x, y)
    if (tile && tile.type === 'grass' && tile.soil === 'tilled') {
      tile.soil = 'planted'
      return true
    }
    return false
  }

  toCell(tile: TerrainTile): Cell {
    if (tile.type === 'tree') return { glyph: '♣', fg: '#52b788' }
    if (tile.type === 'water') return { glyph: '~', fg: '#4895ef' }
    if (tile.soil === 'planted') return { glyph: '.', fg: '#5c3d11' }
    if (tile.soil === 'tilled') return { glyph: '.', fg: '#92400e' }
    return { glyph: ' ', fg: '' }
  }
}
