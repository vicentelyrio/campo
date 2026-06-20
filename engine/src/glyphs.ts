export interface GlyphDef {
  glyph: string
  fg?: string
}

const table: GlyphDef[] = []
const codesByKey = new Map<string, number>()

export function registerGlyph(key: string, def: GlyphDef): number {
  if (codesByKey.has(key)) {
    return codesByKey.get(key)!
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
  Crop: registerGlyph('crop', { glyph: 'î', fg: '#4ade80' }),
} as const
