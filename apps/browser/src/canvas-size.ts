export interface CanvasSize {
  width: number
  height: number
}

export function fitCanvasToContainer(canvas: HTMLCanvasElement): CanvasSize {
  const rect = canvas.parentElement?.getBoundingClientRect()
  const width = Math.floor(rect?.width ?? canvas.width)
  const height = Math.floor(rect?.height ?? canvas.height)
  canvas.width = width
  canvas.height = height
  return { width, height }
}

export function onContainerResize(
  canvas: HTMLCanvasElement,
  callback: (size: CanvasSize) => void,
): () => void {
  const parent = canvas.parentElement
  if (!parent) return () => {}

  const observer = new ResizeObserver(() => {
    callback(fitCanvasToContainer(canvas))
  })
  observer.observe(parent)
  return () => observer.disconnect()
}
