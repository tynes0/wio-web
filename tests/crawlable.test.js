import test from 'node:test'
import assert from 'node:assert/strict'
import { documentationUrl, escapeHtml, resolveDocumentLink } from '../scripts/build-crawlable.mjs'

test('documentation URLs are real localized paths rather than hash routes', () => {
  assert.equal(documentationUrl('https://wio-web.vercel.app', 'tr', 'getting-started'),
    'https://wio-web.vercel.app/tr/docs/getting-started/')
  assert.throws(() => documentationUrl('https://wio-web.vercel.app', 'fr', '../escape'))
})

test('relative documentation links stay localized and preserve anchors', () => {
  const catalog = [{ id: 'types', localizedPaths: { en: 'docs/en/types.md', tr: 'docs/tr/types.md' } }]
  assert.deepEqual(resolveDocumentLink('types.md#objects', 'docs/tr/start.md', 'tr', 'https://example.test', catalog),
    { href: 'https://example.test/tr/docs/types/#objects', external: false })
  assert.equal(resolveDocumentLink('javascript:alert(1)', '', 'en', 'https://example.test').href, '')
  assert.equal(resolveDocumentLink('//unsafe.test', '', 'en', 'https://example.test').href, '')
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;')
})
