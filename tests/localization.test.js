import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chooseLocale, translateText } from '../src/localization.js'
import { turkish } from '../src/translations.js'
import {
  docsCatalog,
  canonicalDocId,
  documentedWioVersion,
  referenceTargetVersion,
  resolveDocumentationLink,
  documentationRef,
  getRawDocUrl,
} from '../src/docsCatalog.js'
import reference from '../src/reference-data.js'
import { renderMarkdown } from '../src/markdown.js'
import { readRoute } from '../src/routing.js'

test('locale URL overrides preference; unsupported locale is not sent to a translator', () => {
  assert.equal(chooseLocale('?lang=tr', 'en'), 'tr')
  assert.equal(chooseLocale('?lang=en', 'tr'), 'en')
  assert.equal(chooseLocale('?lang=de', 'tr'), 'tr')
  assert.equal(chooseLocale('', ''), 'en')
})

test('reviewed Turkish text preserves React boundary whitespace', () => {
  assert.equal(translateText('  Search\n', 'tr', turkish), '  Ara\n')
  assert.equal(translateText('Copy code', 'en', turkish), 'Copy code')
  assert.equal(translateText('Copy main.wio', 'tr', turkish), 'main.wio kopyala')
  assert.equal(translateText('std::Result<T>', 'tr', turkish), 'std::Result<T>')
})

test('v1 reference does not relabel current downloads or std as v1', () => {
  assert.equal(referenceTargetVersion, '1.0')
  assert.equal(documentedWioVersion, '0.20.23')
})

test('public documents are pinned independently of current std release data', () => {
  assert.match(documentationRef, /^[0-9a-f]{40}$/)
  assert.ok(getRawDocUrl('docs/tr/types.md').includes(`/${documentationRef}/docs/tr/types.md`))
})

test('every legacy route/path targets an existing current topic', () => {
  const ids = new Set(docsCatalog.map((doc) => doc.id))
  for (const target of [...Object.values(reference.aliases), ...Object.values(reference.paths)]) {
    assert.ok(ids.has(target), target)
  }
})

test('development and technical code identities are not silently translated away', () => {
  const marker =
    '* Development is ongoing. Marked features may be unavailable or only partially implemented.'
  assert.ok(translateText(marker, 'tr', turkish).startsWith('*'))
  assert.equal(translateText('std::Result<T>', 'tr', turkish), 'std::Result<T>')
  assert.equal(translateText('main.wio', 'tr', turkish), 'main.wio')
})

test('every current document has paired localized paths and translated metadata', () => {
  assert.equal(new Set(docsCatalog.map((doc) => doc.id)).size, docsCatalog.length)
  for (const required of [
    'literals',
    'numbers',
    'nullable-flow',
    'closures',
    'patterns',
    'async-patterns',
    'sdk-values',
    'attribute-recipes',
    'native-project',
    'sdk-hosting',
    'cli-options',
  ]) {
    assert.ok(
      docsCatalog.some((doc) => doc.id === required),
      `Missing detailed reference: ${required}`,
    )
  }
  for (const doc of docsCatalog) {
    assert.ok(doc.localizedPaths.en.startsWith('docs/en/'))
    assert.ok(doc.localizedPaths.tr.startsWith('docs/tr/'))
    assert.ok(doc.titleTr.length > 0)
    assert.ok(doc.descriptionTr.length > 0)
    assert.ok(doc.headings.length > 0)
    assert.equal(translateText(doc.title, 'tr', turkish), doc.titleTr)
  }
})

test('retired guide paths and version ids resolve to consolidated topics', () => {
  assert.equal(canonicalDocId('release-notes-0-20-8'), 'changes')
  assert.equal(readRoute('#docs/language-spec-0-17').id, 'application')
  assert.equal(readRoute('#docs/editor-ecosystem').id, 'editors')
  assert.equal(
    resolveDocumentationLink('docs/en/overview.md', '../tr/objects.md').href,
    '#docs/objects',
  )
})

test('translated headings keep canonical cross-language deep links', () => {
  const html = renderMarkdown('# Başlık\n\n## Yaşam süresi', { headingIds: ['title', 'lifetime'] })
  assert.match(html, /id="lifetime"/)
  assert.match(html, /Yaşam süresi/)
})
