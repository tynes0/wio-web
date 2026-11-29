import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nextOption, findOption } from '../src/selection.js'

const options = [
  { value: 'en', label: 'English' },
  { value: 'none', label: 'Unavailable', disabled: true },
  { value: 'tr', label: 'Türkçe' },
]

test('themed menu keyboard movement wraps and skips unavailable options', () => {
  assert.equal(nextOption(options, 0, 1), 2)
  assert.equal(nextOption(options, 2, 1), 0)
  assert.equal(nextOption(options, 0, -1), 2)
})
test('Home/End and empty selectable sets have explicit results', () => {
  assert.equal(nextOption(options, -1, 1), 0)
  assert.equal(nextOption(options, 0, -1), 2)
  assert.equal(nextOption([], 0, 1), -1)
  assert.equal(nextOption([{ disabled: true }], 0, 1), -1)
})
test('type-ahead uses localized visible labels, never disabled entries', () => {
  assert.equal(findOption(options, 'tü', 'tr'), 2)
  assert.equal(findOption(options, 'un', 'en'), -1)
  assert.equal(findOption(options, 'eng'), 0)
})
