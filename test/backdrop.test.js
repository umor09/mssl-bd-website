import assert from 'node:assert/strict'
import { test } from 'node:test'
import { backdropStyle } from '../src/lib/backdrop.js'

const four = (c) => [c, c, c, c]

test('white and transparent photo backgrounds are left alone', () => {
  assert.deepEqual(backdropStyle(four([255, 255, 255, 255])), {})
  assert.deepEqual(backdropStyle(four([0, 0, 0, 0])), {})
})
test('light backgrounds become white and dark ones colour the frame', () => {
  assert.equal(backdropStyle(four([230, 230, 230, 255])).photo.filter, 'brightness(1.109)')
  assert.equal(backdropStyle(four([10, 12, 14, 255])).frame.background, 'rgb(10 12 14)')
})
test('a photo without one plain background is left alone', () => {
  assert.deepEqual(backdropStyle([[255, 255, 255, 255], [20, 20, 20, 255], [90, 90, 90, 255], [255, 255, 255, 255]]), {})
})
