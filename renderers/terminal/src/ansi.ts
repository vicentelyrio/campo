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
  // placeholder — real impl would map hex to ANSI 256/truecolor codes
  return `${ESC}[37m`
}

export function resetColor(): string {
  return `${ESC}[0m`
}
