export interface GlyphDef {
  glyph: string
  fg?: string
}

const table: GlyphDef[] = []
const codesByKey = new Map<string, number>()

export function registerGlyph(key: string, def: GlyphDef): number {
  if (codesByKey.has(key)) {
    return codesByKey.get(key) ?? -1
  }
  const code = table.length
  table.push(def)
  codesByKey.set(key, code)
  return code
}

export function glyphFor(code: number): GlyphDef {
  return table[code] ?? { glyph: '?' }
}

// Registered once, at module load, in a fixed order — codes are stable
// for the lifetime of the process as long as registration order doesn't change.
export const GlyphCode = {
  Player: registerGlyph('player', { glyph: '@', fg: '#ffffff' }),
  CropSeedling: registerGlyph('crop-seedling', { glyph: ',', fg: '#bbf7d0' }),
  CropGrowing: registerGlyph('crop-growing', { glyph: 'i', fg: '#4ade80' }),
  CropMature: registerGlyph('crop-mature', { glyph: 'î', fg: '#16a34a' }),
  Tree: registerGlyph('tree', { glyph: '♣', fg: '#52b788' }),
  Wood: registerGlyph('wood', { glyph: '≡', fg: '#a16207' }),
  ConstructionSite: registerGlyph('construction-site', {
    glyph: '▒',
    fg: '#6b7280',
  }),
  House: registerGlyph('house', { glyph: '#', fg: '#d97706' }),
} as const
