import { mkdir, writeFile, readFile, rm, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { githubRequestOptions } from './github-request.mjs'
import { docsCatalog, documentedWioVersion, documentationRef } from '../src/docsCatalog.js'

const root = fileURLToPath(new URL('../public/content/', import.meta.url))
const sourceRoot = process.env.WIO_DOCS_ROOT
async function save(url, destination) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, githubRequestOptions(url))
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
if (path.dirname(generatedDocs) !== path.resolve(root))
  throw new Error('Invalid generated-docs path')
await rm(generatedDocs, { recursive: true, force: true })
const queue = docsCatalog.flatMap((doc) => Object.values(doc.localizedPaths))
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const source = queue.shift()
      const destination = path.join(root, source)
      if (sourceRoot) {
        const contents = await readFile(path.join(sourceRoot, source))
        await mkdir(path.dirname(destination), { recursive: true })
        await writeFile(destination, contents)
      } else {
        await save(
          `https://raw.githubusercontent.com/tynes0/wio/${documentationRef}/${source}`,
          destination,
        )
      }
    }
  }),
)
await save(
  'https://api.github.com/repos/tynes0/wio/releases?per_page=100',
  path.join(root, 'releases.json'),
)
const response = sourceRoot ? null : await fetch(
  `https://api.github.com/repos/tynes0/wio/contents/std?ref=v${documentedWioVersion}`,
  githubRequestOptions('https://api.github.com'),
)
if (response && !response.ok) throw new Error(`Cannot read std inventory: ${response.status}`)
const inventory = sourceRoot
  ? (await readdir(path.join(sourceRoot, 'std'), { withFileTypes: true }))
    .map((entry) => ({ name: entry.name, type: entry.isFile() ? 'file' : 'directory' }))
  : await response.json()
const modules = inventory.filter(
  (file) => file.type === 'file' && file.name.endsWith('.wio'),
)
const stdQueue = [...modules]
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (stdQueue.length) {
      const file = stdQueue.shift()
      const destination = path.join(root, 'std', file.name)
      await mkdir(path.dirname(destination), { recursive: true })
      if (sourceRoot) await writeFile(destination, await readFile(path.join(sourceRoot, 'std', file.name)))
      else await save(file.download_url, destination)
    }
  }),
)
await writeFile(
  path.join(root, 'std.json'),
  JSON.stringify(modules.map((file) => file.name.slice(0, -4))),
)
const apiPaths = ['index', ...modules.map((file) => file.name.slice(0, -4))]
let apiIndex
let declarationCount = 0
for (const name of apiPaths) {
  const relative = `docs/reference/std/${name}.json`
  const destination = path.join(root, 'std-api', `${name}.json`)
  await mkdir(path.dirname(destination), { recursive: true })
  if (sourceRoot) await writeFile(destination, await readFile(path.join(sourceRoot, relative)))
  else
    await save(
      `https://raw.githubusercontent.com/tynes0/wio/${documentationRef}/${relative}`,
      destination,
    )
  const data = JSON.parse(await readFile(destination, 'utf8'))
  if (data.baseline !== documentedWioVersion) throw new Error(`Stale std API version: ${name}`)
  if (name === 'index') {
    apiIndex = data
    const expected = modules
      .map((file) => file.name.slice(0, -4))
      .sort()
      .join(',')
    if (
      data.modules
        .map((module) => module.name)
        .sort()
        .join(',') !== expected
    )
      throw new Error('Incomplete current std API module index')
  }
  if (name !== 'index') {
    const indexed = apiIndex.modules.find((module) => module.name === name)
    if (
      data.entries.length !== indexed.count ||
      data.entries
        .map((entry) => entry.id)
        .sort()
        .join(',') !==
        indexed.symbols
          .map((entry) => entry.id)
          .sort()
          .join(',')
    )
      throw new Error(`Std API symbol/index mismatch: ${name}`)
    for (const locale of ['en', 'tr']) {
      if (
        !data.overview[locale] ||
        !data.notes[locale] ||
        data.entries.some((entry) => !entry.description[locale])
      )
        throw new Error(`Incomplete ${locale} std prose: ${name}`)
    }
    if (!data.examples.length) throw new Error(`Missing std example: ${name}`)
    declarationCount += data.entries.length
    const source = (await readFile(path.join(root, 'std', name + '.wio'), 'utf8'))
      .replace(/^\uFEFF/, '')
      .replace(/\r\n/g, '\n')
    const digest = createHash('sha256').update(source).digest('hex')
    if (digest !== data.sourceSha256)
      throw new Error(`Std source/reference digest mismatch: ${name}`)
  }
}
if (declarationCount !== apiIndex.declarations)
  throw new Error('Std API declaration total mismatch')
console.log(
  `Bundled ${docsCatalog.length * 2} bilingual reference pages and ${modules.length} current std modules.`,
)
