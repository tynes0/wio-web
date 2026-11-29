import fs from 'node:fs'
import { createRequire } from 'node:module'
import { turkish } from '../src/translations.js'

const require = createRequire(import.meta.url)
const parser = require('@babel/parser')
const traverse = require('@babel/traverse').default
const strings = new Set()
for (const name of ['App.jsx', 'components.jsx', 'Learning.jsx', 'Downloads.jsx', 'Reference.jsx', 'examples.js', 'stdCatalog.js', 'releases.js']) {
  const ast = parser.parse(fs.readFileSync(`src/${name}`, 'utf8'), { sourceType: 'module', plugins: ['jsx'] })
  traverse(ast, {
    JSXText(path) {
      const value = path.node.value.replace(/\s+/g, ' ').trim()
      if (/[A-Za-z]/.test(value)) strings.add(value)
    },
    StringLiteral(path) {
      const value = path.node.value.replace(/\s+/g, ' ').trim()
      if (!value || value.includes('\n') || /[{};]|https?:|^#|^\//.test(value)) return
      if (path.parent.type === 'ImportDeclaration') return
      if (path.parent.type === 'JSXAttribute' && !['title', 'label', 'placeholder', 'aria-label', 'alt'].includes(path.parent.name.name)) return
      if (path.parent.type === 'ObjectProperty' && !['title', 'description', 'category', 'summary', 'label'].includes(path.parent.key.name)) return
      if (/^[A-Z][a-z]|[.!?…]$/.test(value)) strings.add(value)
    },
  })
}
const missing = [...strings].filter((value) => turkish[value] === undefined).sort()
for (const value of missing) console.log(JSON.stringify(value))
console.log(`${missing.length} strings need review; ${strings.size} extracted candidates.`)
