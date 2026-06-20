# campo

An ASCII farming game, built as an excuse to play with ECS architecture.

## Idea

A small farming sim — till soil, plant crops, watch them grow, harvest — rendered
entirely in ASCII/monospace glyphs. The core goal isn't the game itself so much as
the architecture: a simulation engine that has **zero knowledge of where it's
rendered**, so the same game logic can run as a browser canvas app or a real
terminal app, swapped at the entry-point level.

## Architecture

The project is split so that rendering and input are pluggable adapters around a
platform-agnostic core:

- **`engine/`** — the ECS simulation (built on [bitecs](https://github.com/NateTheGreatt/bitECS)).
  Pure TypeScript, no DOM, no Node built-ins. Defines the shared contracts
  (`Renderer`, `InputSource`, `Intent`, `Cell`, `RenderEntity`) that every other
  package implements or consumes. The engine doesn't know if it's being drawn to
  a `<canvas>` or a terminal — it just produces a grid + entity snapshot each tick.
- **`renderers/browser`** — draws the engine's snapshot to an HTML5 Canvas using
  monospace glyphs (`CanvasRenderer`).
- **`renderers/terminal`** — draws the same snapshot to a real terminal via ANSI
  escape codes (`TerminalRenderer`).
- **`inputs/browser`** — translates browser `keydown` events into engine `Intent`s
  (`KeyboardInputSource`).
- **`inputs/terminal`** — translates raw stdin bytes into the same `Intent`s
  (`TerminalInputSource`).
- **`apps/browser`** — entry point that wires engine + `browser-renderer` +
  `browser-input` into a runnable web app.
- **`apps/terminal`** — entry point that wires engine + `terminal-renderer` +
  `terminal-input` into a runnable Node CLI app.

Neither renderer package depends on the other, and neither input package depends
on the other — the only shared dependency across all of them is `engine`, which
defines the contracts both sides implement independently.

## Stack

- **Language**: TypeScript
- **ECS**: [bitecs](https://github.com/NateTheGreatt/bitECS) — typed-array/SoA based, fast, minimal API
- **Bundler**: [rolldown](https://rolldown.rs)
- **Monorepo orchestration**: [Turborepo](https://turborepo.com)
- **Package manager**: pnpm workspaces
- **Rendering targets**: HTML5 Canvas (browser) and ANSI escape codes (terminal)

## Project structure

```
campo/
├── engine/                 # @campo/engine — platform-agnostic ECS core
├── renderers/
│   ├── browser/            # @campo/browser-renderer — Canvas
│   └── terminal/           # @campo/terminal-renderer — ANSI
├── inputs/
│   ├── browser/            # @campo/browser-input — keydown events
│   └── terminal/           # @campo/terminal-input — raw stdin
├── apps/
│   ├── browser/            # @campo/browser-app — web entry point
│   └── terminal/           # @campo/terminal-app — CLI entry point
├── packages/
│   └── tsconfig/           # @campo/tsconfig — shared base/library/browser/node configs
└── turbo.json
```

## Status

Early scaffolding — workspace, build tooling, and the renderer/input contracts are
in place. The actual ECS components, systems (growth, tilling, planting), and game
loop are still to be built.
