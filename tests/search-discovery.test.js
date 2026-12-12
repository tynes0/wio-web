import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('Search Console verification remains a deployable public asset', async () => {
  const name = 'googlecf2a2510ac12babe.html'
  const source = await readFile(new URL(`../public/${name}`, import.meta.url), 'utf8')
  assert.equal(source.trim(), `google-site-verification: ${name}`)
})

test('Homepage identifies Wio as a programming language without hiding it from search', async () => {
  const source = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(source, /<title>Wio Programming Language/)
  assert.match(source, /statically typed programming language/)
  assert.doesNotMatch(source, /noindex/i)
})
