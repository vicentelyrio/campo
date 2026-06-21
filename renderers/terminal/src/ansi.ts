export const ESC = '\x1b'

export function cursorTo(x: number, y: number): string {
  return `${ESC}[${y + 1};${x + 1}H`
}

export function clearScreen(): string {
  return `${ESC}[2J`
}

export function hideCursor(): string {
  return `${ESC}[?25l`
}

export function showCursor(): string {
  return `${ESC}[?25h`
}

export function fgColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${ESC}[38;2;${r};${g};${b}m`
}

export function resetColor(): string {
  return `${ESC}[0m`
}
