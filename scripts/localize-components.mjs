// One-time, deterministic JSX text-boundary migration. Does not modify code samples.
import fs from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const parser = require('@babel/parser')
const traverse = require('@babel/traverse').default

for (const file of ['App.jsx', 'components.jsx', 'Reference.jsx', 'Learning.jsx', 'Downloads.jsx']) {
  const path = `src/${file}`
  let source = fs.readFileSync(path, 'utf8')
  if (source.includes("import { Localize } from './Locale.jsx'")) continue
  const ast = parser.parse(source, { sourceType: 'module', plugins: ['jsx'] })
  const edits = []
  traverse(ast, { ReturnStatement(path) {
    const argument = path.node.argument
    if (!argument || !['JSXElement', 'JSXFragment'].includes(argument.type)) return
    const owner = path.getFunctionParent()
    if (!owner?.node.id?.name || !/^[A-Z]/.test(owner.node.id.name)) return
    edits.push([argument.end, '</Localize>'], [argument.start, '<Localize>'])
  } })
  for (const [position, text] of edits.sort((a, b) => b[0] - a[0])) source = source.slice(0, position) + text + source.slice(position)
  fs.writeFileSync(path, "import { Localize } from './Locale.jsx'\n" + source)
}
