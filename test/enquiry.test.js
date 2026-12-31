import assert from 'node:assert/strict'
import { test } from 'node:test'
import { composeEnquiry, mailtoHref } from '../src/lib/enquiry.js'
import { products, categories } from '../src/data/products.js'
import { services, serviceBySlug } from '../src/data/services.js'

const base = { name: ' Rahim ', company: '', contact: 'r@example.com', topic: 'Servers', message: 'Need 2 & more' }

test('leaves out an empty company line', () => {
  assert.equal(composeEnquiry(base).body, 'Need 2 & more\n\nName: Rahim\nReply to: r@example.com')
})
test('includes the company when given', () => {
  assert.match(composeEnquiry({ ...base, company: 'ACME' }).body, /\nCompany: ACME\n/)
})
test('escapes characters that would cut a mailto link short', () => {
  const url = new URL(mailtoHref('a@example.com', composeEnquiry(base)))
  assert.match(url.searchParams.get('body'), /2 & more/)
})
test('related services and product categories exist', () => {
  for (const s of services) for (const r of s.related) assert.ok(serviceBySlug(r), r)
  for (const p of products) assert.ok(categories.includes(p.category), p.name)
})
