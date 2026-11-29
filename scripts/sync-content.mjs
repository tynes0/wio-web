import { mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { docsCatalog, documentedWioVersion, documentationRef } from '../src/docsCatalog.js'

const root = fileURLToPath(new URL('../public/content/', import.meta.url))
const sourceRoot = process.env.WIO_DOCS_ROOT
async function save(url, destination) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
      if (!response.ok) throw new Error(`${response.status}: ${url}`)
      await mkdir(path.dirname(destination), { recursive: true })
      await writeFile(destination, await response.text())
      return
    } catch (error) {
      if (attempt === 2) throw error
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)))
    }
  }
}

// This directory contains only ignored generated content from this script.
// Never follow a caller-supplied destination or delete source documentation.
const generatedDocs = path.resolve(root, 'docs')
if (path.dirname(generatedDocs) !== path.resolve(root)) throw new Error('Invalid generated-docs path')
await rm(generatedDocs, { recursive: true, force: true })
const queue = docsCatalog.flatMap((doc) => Object.values(doc.localizedPaths))
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const source = queue.shift()
    const destination = path.join(root, source)
    if (sourceRoot) {
      const contents = await readFile(path.join(sourceRoot, source))
      await mkdir(path.dirname(destination), { recursive: true })
      await writeFile(destination, contents)
    } else {
      await save(`https://raw.githubusercontent.com/tynes0/wio/${documentationRef}/${source}`, destination)
    }
  }
}))
await save('https://api.github.com/repos/tynes0/wio/releases?per_page=100', path.join(root, 'releases.json'))
const response = await fetch(`https://api.github.com/repos/tynes0/wio/contents/std?ref=v${documentedWioVersion}`)
if (!response.ok) throw new Error(`Cannot read std inventory: ${response.status}`)
const modules = (await response.json()).filter((file) => file.type === 'file' && file.name.endsWith('.wio'))
const stdQueue = [...modules]
await Promise.all(Array.from({ length: 6 }, async () => {
  while (stdQueue.length) {
    const file = stdQueue.shift()
    await save(file.download_url, path.join(root, 'std', file.name))
  }
}))
await writeFile(path.join(root, 'std.json'), JSON.stringify(modules.map((file) => file.name.slice(0, -4))))
console.log(`Bundled ${docsCatalog.length * 2} bilingual reference pages and ${modules.length} current std modules.`)
