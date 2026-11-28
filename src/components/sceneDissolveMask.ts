const width = 288
const height = 144
const feather = 0.008
const clamp = (value: number) => Math.min(1, Math.max(0, value))

export const sceneDissolveSteps = 180

function latticeValue(x: number, y: number) {
  let hash = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967295
}

function smoothstep(value: number) {
  return value * value * (3 - 2 * value)
}

function noise(x: number, y: number) {
  const cellX = Math.floor(x)
  const cellY = Math.floor(y)
  const blendX = smoothstep(x - cellX)
  const blendY = smoothstep(y - cellY)
  const topLeft = latticeValue(cellX, cellY)
  const bottomLeft = latticeValue(cellX, cellY + 1)
  const top = topLeft + (latticeValue(cellX + 1, cellY) - topLeft) * blendX
  const bottom = bottomLeft + (latticeValue(cellX + 1, cellY + 1) - bottomLeft) * blendX
  return top + (bottom - top) * blendY - 0.5
}

export function createSceneDissolveMask(seed: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return null

  const image = context.createImageData(width, height)
  image.data.fill(255)
  const thresholds = new Float32Array(width * height)
  const shift = seed * 131
  const lean = seed % 2 === 0 ? 0.13 : -0.13
  let earliest = Infinity
  let latest = -Infinity

  // A fixed field makes the boundary retrace the same shapes on a scroll back.
  // Larger forms bend the contour while finer noise breaks off small fragments.
  for (let row = 0; row < height; row += 1) {
    const y = row / (height - 1)
    for (let column = 0; column < width; column += 1) {
      const x = column / (width - 1)
      const threshold = (1 - y)
        + (x - 0.5) * lean
        + noise(x * 7 + 11 + shift, y * 5 + 13) * 0.31
        + noise(x * 22 + 29 + shift, y * 12 + 21) * 0.15
        + noise(x * 61 + 47 + shift, y * 31 + 41) * 0.065
        + noise(x * 126 + 71 + shift, y * 67 + 61) * 0.025

      thresholds[row * width + column] = threshold
      earliest = Math.min(earliest, threshold)
      latest = Math.max(latest, threshold)
    }
  }

  const frames = new Map<number, string>()

  return {
    draw(progress: number): string {
      const frame = Math.round(clamp(progress) * sceneDissolveSteps)
      const cached = frames.get(frame)
      if (cached !== undefined) return cached

      const plane = earliest - feather + (latest - earliest + feather * 2) * frame / sceneDissolveSteps
      for (let pixel = 0; pixel < thresholds.length; pixel += 1) {
        const visibility = (thresholds[pixel] - plane + feather) / (2 * feather)
        const alpha = visibility >= 1 ? 255 : visibility <= 0 ? 0 : 255 * smoothstep(visibility)
        image.data[pixel * 4 + 3] = alpha
      }

      context.putImageData(image, 0, 0)
      const source = canvas.toDataURL()
      frames.set(frame, source)
      return source
    },
  }
}
