const DEFAULT_COLS = 56
const DEFAULT_ROWS = 28

export interface TerminalSize {
  cols: number
  rows: number
}

export function getTerminalSize(): TerminalSize {
  return {
    cols: process.stdout.columns ?? DEFAULT_COLS,
    rows: process.stdout.rows ?? DEFAULT_ROWS,
  }
}

export function onTerminalResize(
  callback: (size: TerminalSize) => void,
): () => void {
  const handler = () => callback(getTerminalSize())
  process.stdout.on('resize', handler)
  return () => process.stdout.off('resize', handler)
}
