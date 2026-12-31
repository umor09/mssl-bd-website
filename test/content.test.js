import assert from 'node:assert/strict'
import { test } from 'node:test'
import { categories, productBySlug, products } from '../src/data/products.js'
import { featured, makerOf, models, modelsIn } from '../src/data/models.js'
import { serviceBySlug, services } from '../src/data/services.js'
import { findModels } from '../src/lib/find.js'
import { metaFor, paths } from '../src/meta.js'

test('every link between products and services leads to a real page', () => {
  for (const s of services) {
    for (const r of s.related) assert.ok(serviceBySlug(r), `${s.slug} -> ${r}`)
    for (const p of s.products) assert.ok(productBySlug(p), `${s.slug} -> ${p}`)
  }
  for (const p of products) {
    assert.ok(categories.includes(p.category), p.name)
    for (const s of p.services) assert.ok(serviceBySlug(s), `${p.slug} -> ${s}`)
  }
})
test('every model has a range, specifications and a source, and every range has models', () => {
  for (const m of models) {
    assert.ok(productBySlug(m.range), m.slug)
    assert.ok(m.specs.length >= 2, m.slug)
    assert.match(m.source, /^https:\/\//)
  }
  for (const p of products) assert.ok(modelsIn(p.slug).length, p.slug)
})
test('every page has its own address and title', () => {
  assert.equal(new Set(paths).size, paths.length)
  assert.equal(new Set(paths.map((p) => metaFor(p).title)).size, paths.length)
  for (const p of paths) assert.doesNotMatch(metaFor(p).title, /not found/)
})
test('unknown products and services are reported as not found', () => {
  assert.match(metaFor('/products/nope').title, /not found/)
  assert.match(metaFor('/products/hpe-msa/cisco-c8211-g2').title, /not found/)
  assert.match(metaFor('/services/nope').title, /not found/)
})
test('featured products exist and search matches every word and the brand', () => {
  assert.ok(featured.every(Boolean))
  const all = models.map((m) => ({ ...m, maker: makerOf(m) }))
  assert.deepEqual(findModels(all, { maker: '', text: ' DELL  t360 ' }).map((m) => m.model), ['T360'])
  assert.equal(findModels(all, { maker: 'Cisco', text: 'dell t360' }).length, 0)
  assert.equal(findModels(all, { maker: '', text: '' }).length, models.length)
})
