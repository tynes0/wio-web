import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { docsCatalog } from '../src/docsCatalog.js'
import { generateCrawlableSite } from '../scripts/build-crawlable.mjs'

test('build emits complete non-JavaScript bilingual HTML, nested std and matching sitemap', async () => {
  const scratch = await mkdtemp(path.join(os.tmpdir(), 'wio-crawlable-'))
  try {
    const contentDir = path.join(scratch, 'content')
    const outputDir = path.join(scratch, 'dist')
    await mkdir(outputDir)
    await writeFile(path.join(outputDir, 'index.html'), '<html><head></head><body><div id="root"></div></body></html>')
    for (const doc of docsCatalog) {
      for (const locale of ['en', 'tr']) {
        const source = path.join(contentDir, doc.localizedPaths[locale])
        await mkdir(path.dirname(source), { recursive: true })
        await writeFile(source, '# Reference\n\n```wio\nlet value = "<unsafe>";\n```\n')
      }
    }
    await writeFile(path.join(contentDir, 'std.json'), '["sample"]')
    await mkdir(path.join(contentDir, 'std-api'))
    await writeFile(path.join(contentDir, 'std-api/sample.json'), JSON.stringify({
      overview: { en: 'Sample API', tr: 'Örnek API' }, notes: { en: 'Current', tr: 'Güncel' },
      entries: [
        { id: 'keys', kind: 'enum', name: 'Keys', qualified: 'Std::Keys', signature: 'enum Keys', description: {} },
        { id: 'keys-enter', kind: 'enum_case', name: 'Enter', owner: 'Std::Keys', qualified: 'Std::Keys::Enter', signature: 'Enter = 13', description: {} },
      ], examples: [{ code: 'let key = Std::Keys::Enter;' }],
    }))
    const origin = 'https://docs.example.test'
    const result = await generateCrawlableSite({ contentDir, outputDir, origin })
    assert.equal(result.pages, docsCatalog.length * 2 + 7)
    const sitemap = await readFile(path.join(outputDir, 'sitemap.xml'), 'utf8')
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
    assert.equal(urls.length, result.pages)
    for (const url of urls) {
      const pathname = new URL(url).pathname
      const html = await readFile(path.join(outputDir, pathname, 'index.html'), 'utf8')
      assert.ok(html.includes(`rel="canonical" href="${url}"`), `missing canonical: ${url}`)
      assert.ok(!html.includes('<script type="module"'), `reference unexpectedly needs JavaScript: ${url}`)
    }
    const doc = await readFile(path.join(outputDir, 'tr/docs/getting-started/index.html'), 'utf8')
    assert.ok(doc.includes('<html lang="tr"'))
    assert.ok(doc.includes('&lt;unsafe&gt;'))
    const std = await readFile(path.join(outputDir, 'en/std/sample/index.html'), 'utf8')
    assert.match(std, /<article id="keys">[\s\S]*<article id="keys-enter">/)
    assert.ok(std.includes('let key = Std::Keys::Enter;'))
    assert.ok((await readFile(path.join(outputDir, 'robots.txt'), 'utf8')).includes(`${origin}/sitemap.xml`))
    assert.ok((await readFile(path.join(outputDir, 'llms.txt'), 'utf8')).includes('work in progress'))
  } finally {
    await rm(scratch, { recursive: true, force: true })
  }
})
