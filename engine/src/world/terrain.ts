import type { Cell } from '@core'

export const TerrainTypes = {
  grass: 'grass',
  tree: 'tree',
  water: 'water',
} as const
export type TerrainType = typeof TerrainTypes[keyof typeof TerrainTypes]

export const SoilStates = {
  untilled: 'untilled',
  tilled: 'tilled',
  planted: 'planted',
} as const
export type SoilState = typeof SoilStates[keyof typeof SoilStates]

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
        type: TerrainTypes.grass,
        soil: SoilStates.untilled,
      })),
    )
  }

  get(x: number, y: number): TerrainTile | undefined {
    return this.tiles[y]?.[x]
  }

  isWalkable(x: number, y: number): boolean {
    const tile = this.get(x, y)
    return tile !== undefined && tile.type === TerrainTypes.grass
  }

  till(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.type === TerrainTypes.grass && tile.soil === SoilStates.untilled)
      tile.soil = SoilStates.tilled
  }

  harvest(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.soil === SoilStates.planted) tile.soil = SoilStates.tilled
  }

  chop(x: number, y: number): void {
    const tile = this.get(x, y)
    if (tile && tile.type === TerrainTypes.tree) tile.type = TerrainTypes.grass
  }

  plant(x: number, y: number): boolean {
    const tile = this.get(x, y)
    if (tile && tile.type === TerrainTypes.grass && tile.soil === SoilStates.tilled) {
      tile.soil = SoilStates.planted
      return true
    }
    return false
  }

  toCell(tile: TerrainTile): Cell {
    if (tile.type === TerrainTypes.tree) return { glyph: '♣', fg: '#52b788' }
    if (tile.type === TerrainTypes.water) return { glyph: '~', fg: '#4895ef' }
    if (tile.soil === SoilStates.planted) return { glyph: '.', fg: '#5c3d11' }
    if (tile.soil === SoilStates.tilled) return { glyph: '.', fg: '#92400e' }
    return { glyph: ' ', fg: '' }
  }
}
