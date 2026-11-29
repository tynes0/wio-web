// Build catalog metadata from the owned Wio reference, never from guessed paths.
import fs from 'node:fs'
import path from 'node:path'
import { docsCatalog as oldCatalog } from '../src/docsCatalog.js'

const root = process.env.WIO_DOCS_ROOT || process.argv[2]
if (!root) throw new Error('Usage: node scripts/prepare-reference.mjs WIO_SOURCE_ROOT')
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/reference/catalog.json'), 'utf8'))
const targets = new Set(manifest.documents.map((row) => row[0]))
const special = {
  overview: 'documentation-map',
  'known-issues': 'troubleshooting',
  'vm-runtime': 'backends',
  'vm-artifacts': 'project-system',
  'application-model-0-17': 'application',
  'language-spec-0-17': 'application',
  'language-spec-0-16': 'async-model',
  'language-spec-0-15': 'attributes',
  'language-spec-0-13': 'text',
  'language-spec-0-11': 'errors',
  'language-spec-0-10': 'generics',
  'language-spec-0-9': 'generics',
  'language-spec-0-8': 'types',
  'std-spec-0-11': 'std',
  'attribute-system': 'attributes',
  'async-evolution': 'async-model',
  'language-evolution': 'status',
  'reference-lifetimes': 'references',
  'editor-ecosystem': 'editors',
  'self-hosted-cli': 'cli-reference',
  'filesystem-errors': 'errors',
  fuzzing: 'testing',
  runtime: 'types',
  'sdk-evolution': 'sdk',
  examples: 'documentation-map',
  faq: 'troubleshooting',
  compatibility: 'status',
  freeze: 'status',
  'v1-release-plan': 'status',
  'post-v1-roadmap': 'changes',
  traceability: 'testing',
}
const redirectPath = path.join(root, 'docs/reference/redirects.json')
const previous = fs.existsSync(redirectPath)
  ? JSON.parse(fs.readFileSync(redirectPath, 'utf8'))
  : {}
const aliases = { ...previous.aliases }
const paths = { ...previous.paths }
for (const [id, target] of Object.entries(special)) {
  if (!targets.has(id)) aliases[id] = target
}
for (const old of oldCatalog) {
  const id = targets.has(old.id)
    ? old.id
    : special[old.id] ||
      (old.id.startsWith('release-')
        ? 'changes'
        : old.id.startsWith('language-spec')
          ? 'language'
          : old.id.startsWith('sdk-parity')
            ? 'sdk'
            : null)
  if (!id) throw new Error(`Unmapped old reference ${old.id}`)
  if (id !== old.id) aliases[old.id] = id
  paths[old.sourcePath] = id
}
const retirement = JSON.parse(
  fs.readFileSync(path.join(root, 'docs/reference/retired.json'), 'utf8'),
)
for (const item of retirement.retired) {
  const row = manifest.documents.find(
    (candidate) => `docs/en/${candidate[1]}.md` === item.replacement[0],
  )
  if (row) paths[item.path] = row[0]
}
const documents = manifest.documents.map(([id, slug, category, title, titleTr]) => {
  const content = {}
  for (const language of manifest.locales)
    content[language] = fs
      .readFileSync(path.join(root, `docs/${language}/${slug}.md`), 'utf8')
      .replace(/\r\n/g, '\n')
  const paragraph = (value) =>
    value
      .split('\n\n')
      .slice(1)
      .find((text) => text.trim() && !text.startsWith('#'))
      ?.replace(/\s+/g, ' ')
      .trim() || ''
  const headings = [...content.en.matchAll(/^#{1,6}\s+(.+)$/gm)].map((match) =>
    match[1]
      .replace(/[`*_]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s/g, '-'),
  )
  return {
    id,
    slug,
    category,
    title,
    titleTr,
    description: paragraph(content.en),
    descriptionTr: paragraph(content.tr),
    sourcePath: `docs/en/${slug}.md`,
    localizedPaths: { en: `docs/en/${slug}.md`, tr: `docs/tr/${slug}.md` },
    headings,
  }
})
// Early catalogs used a filename slug in two redirect targets. Canonicalize
// these to route IDs and reject every unknown destination before publishing.
for (const mapping of [aliases, paths]) {
  for (const [key, value] of Object.entries(mapping)) {
    if (targets.has(value)) continue
    const target = documents.find((document) => document.slug === value)
    if (!target) throw new Error(`Unknown redirect target: ${key} -> ${value}`)
    mapping[key] = target.id
  }
}
const data = {
  target: manifest.target,
  implementationBaseline: manifest.implementationBaseline,
  documents,
  aliases,
  paths,
}
fs.writeFileSync(
  'src/reference-data.js',
  '// Generated from Wio docs/reference/catalog.json.\nexport default ' +
    JSON.stringify(data, null, 2) +
    '\n',
)
if (process.argv.includes('--write-redirects')) {
  fs.writeFileSync(
    path.join(root, 'docs/reference/redirects.json'),
    JSON.stringify({ aliases, paths }, null, 2) + '\n',
  )
}
console.log(
  `Prepared ${documents.length} paired documents and ${Object.keys(paths).length} legacy path redirects.`,
)
