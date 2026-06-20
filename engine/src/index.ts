export * from "./contracts.js"
export { createGameWorld } from "./world.js"
export { createGameLoop, type GameLoop } from "./loop.js"
export { Terrain, type SoilState, type TerrainTile } from "./terrain.js"
export { Building, Choppable, Construction, Growable, Health, Position, Renderable } from "./components.js"
export { GlyphCode, registerGlyph, glyphFor } from "./glyphs.js"
export { buildSnapshot } from "./snapshot.js"
export {
  type GameState,
  createInitialState,
  spatialGet,
  spatialSet,
  spatialClear,
  WORLD_WIDTH,
  WORLD_HEIGHT,
} from "./core/game-state.js"
export {
  type System,
  type TickContext,
  type Pipeline,
  createPipeline,
} from "./core/system.js"
export { createGamePipeline } from "./systems.js"
