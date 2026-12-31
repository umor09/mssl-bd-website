// Filters models by brand and by words, all of which must appear somewhere in the entry.
export function findModels(models, { maker, text }) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  return models.filter((m) => {
    if (maker && m.maker !== maker) return false
    const entry = [m.maker, m.name, m.model, m.category, m.summary, ...m.specs.flat()].join(' ').toLowerCase()
    return words.every((w) => entry.includes(w))
  })
}
