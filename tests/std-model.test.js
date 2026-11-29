import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildApiTree, filterApiTree, searchApiGroups, countMembers } from '../src/std-model.js'

const entry = (id, name, kind, owner = 'std', signature = `${kind} ${name}`) => ({
  id,
  name,
  kind,
  owner,
  qualified: `${owner}::${name}`,
  signature,
  visibility: 'public',
})
const records = [
  entry('keys', 'KeyCode', 'enum'),
  entry('enter', 'Enter', 'enum_case', 'std::KeyCode'),
  entry('escape', 'Escape', 'enum_case', 'std::KeyCode'),
  entry('point', 'Point', 'component'),
  entry('x', 'x', 'field', 'std::Point'),
  entry('ops', 'PointOps', 'extension', 'std', 'extension PointOps for Point'),
  entry('read', 'Read', 'method', 'std::PointOps'),
  entry('free', 'Print', 'function'),
]

test('enum cases, fields and methods never become independent top-level cards', () => {
  const roots = buildApiTree(records)
  assert.deepEqual(
    roots.map((node) => node.entry.id),
    ['keys', 'point', 'free'],
  )
  assert.equal(countMembers(roots[0]), 2)
  assert.deepEqual(
    roots[1].children.map((node) => node.entry.id),
    ['x', 'ops', 'read'],
  )
})

test('member search retains its owner and exact deep-link identity', () => {
  const results = searchApiGroups([{ name: 'console', symbols: records }], 'Enter')
  assert.equal(results.length, 1)
  assert.equal(results[0].entry.id, 'keys')
  assert.equal(results[0].anchorId, 'enter')
})

test('module query finds members without flattening their declaring type', () => {
  const roots = filterApiTree(buildApiTree(records), { query: 'Escape' })
  assert.equal(roots.length, 1)
  assert.equal(roots[0].entry.id, 'keys')
  assert.deepEqual(
    roots[0].children.map((node) => node.entry.id),
    ['escape'],
  )
})

test('type queries keep their full member list; private filtering remains explicit', () => {
  const roots = buildApiTree([
    ...records,
    { ...entry('hidden', 'secret', 'field', 'std::Point'), visibility: 'private' },
  ])
  const shown = filterApiTree(roots, { query: 'Point', includePrivate: false })
  assert.equal(countMembers(shown[0]), 3)
})

test('all nominal owner kinds keep overload records and nested types', () => {
  for (const kind of ['object', 'component', 'interface', 'enum', 'flagset']) {
    const roots = buildApiTree([
      entry('type', 'Owner', kind),
      entry('one', 'Read', 'method', 'std::Owner', 'fn Read() -> i32'),
      entry('two', 'Read', 'method', 'std::Owner', 'fn Read(index: usize) -> i32'),
    ])
    assert.equal(roots.length, 1)
    assert.equal(roots[0].children.length, 2)
  }
})
