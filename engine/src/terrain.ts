import type { Cell } from './contracts.js'

export type SoilState = 'untilled' | 'tilled' | 'planted'
export type TerrainType = 'grass' | 'tree' | 'water'

export interface TerrainTile {
  type: TerrainType
  soil: SoilState
}

// Deterministic pseudo-random value in [0, 1) for a given (x, y)
function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

// Smoothed value over a 3×3 neighborhood — creates natural blob shapes
function smoothHash(x: number, y: number): number {
  let sum = 0
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      sum += hash(x + dx, y + dy)
    }
  }
  return sum / 9
}

function typeAt(x: number, y: number): TerrainType {
  const s = smoothHash(x, y)
  if (s > 0.62) return 'tree'
  if (s < 0.32) return 'water'
  return 'grass'
}

export class Terrain {
  private tiles: TerrainTile[][]

  constructor(
    public readonly width: number,
    public readonly height: number,
  ) {
    this.tiles = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => ({
        type: typeAt(x, y),
        soil: 'untilled' as const,
      })),
    )

    // Guarantee walkable grass around the player spawn point
    const cx = Math.floor(width / 2)
    const cy = Math.floor(height / 2)
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const tile = this.tiles[cy + dy]?.[cx + dx]
        if (tile) tile.type = 'grass'
      }
    }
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
    if (tile && tile.type === 'grass' && tile.soil === 'untilled') tile.soil = 'tilled'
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
    return { glyph: " ", fg: '' }
  }
}
