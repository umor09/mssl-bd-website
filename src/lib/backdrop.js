// Product photos come with white, off-white, grey or black backgrounds. This looks at the
// four corners of a photo and says how to make its background run into the white frame.
//
// corners: four [red, green, blue, alpha] values, 0 to 255.
export function backdropStyle(corners) {
  const solid = corners.map(([r, g, b, a]) => [r, g, b].map((v) => (v * a + 255 * (255 - a)) / 255))
  const all = solid.flat()
  const low = Math.min(...all)
  const even = [0, 1, 2].every((i) => {
    const channel = solid.map((c) => c[i])
    return Math.max(...channel) - Math.min(...channel) <= 14
  })
  if (!even || low >= 254) return {}
  // A light background is brightened until it is white.
  if (low >= 205) return { photo: { filter: `brightness(${(255 / low).toFixed(3)})` } }
  // A darker one cannot become white, so the frame takes its colour.
  const [r, g, b] = [0, 1, 2].map((i) => Math.round(solid.reduce((sum, c) => sum + c[i], 0) / 4))
  return { frame: { background: `rgb(${r} ${g} ${b})` } }
}

export function readCorners(img) {
  const size = 40
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d', { willReadFrequently: true })
  context.drawImage(img, 0, 0, size, size)
  const at = (x, y) => [...context.getImageData(x, y, 1, 1).data]
  return [at(0, 0), at(size - 1, 0), at(0, size - 1), at(size - 1, size - 1)]
}
