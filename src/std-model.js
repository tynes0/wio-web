const ownerKinds = new Set(['object', 'component', 'interface', 'enum', 'flagset', 'extension'])

const ownerOf = (entry) => entry.owner ?? entry.qualified.split('::').slice(0, -1).join('::')

// Keep every source record, but present members under their nominal owner.
// Extension declarations and their operations join a local target type when
// available; original qualified owners remain intact for source provenance.
export function buildApiTree(entries) {
  const nodes = entries.map((entry) => ({ entry, children: [] }))
  const owners = new Map(
    nodes
      .filter((node) => ownerKinds.has(node.entry.kind))
      .map((node) => [node.entry.qualified, node]),
  )
  const extensionTargets = new Map()
  for (const node of nodes) {
    if (node.entry.kind !== 'extension') continue
    const targetName = node.entry.signature.match(/\bfor\s+([\w:]+)/)?.[1]
    if (!targetName) continue
    const target = owners.get(targetName) || owners.get(`${ownerOf(node.entry)}::${targetName}`)
    if (target && target !== node && target.entry.kind !== 'extension')
      extensionTargets.set(node.entry.qualified, target)
  }
  const roots = []
  for (const node of nodes) {
    if (node.entry.kind === 'realm') continue
    const parent =
      extensionTargets.get(node.entry.qualified) ||
      extensionTargets.get(ownerOf(node.entry)) ||
      owners.get(ownerOf(node.entry))
    if (parent && parent !== node) parent.children.push(node)
    else roots.push(node)
  }
  return roots
}

export function entryMatches(entry, query, locale = 'en') {
  const value = `${entry.name} ${entry.qualified} ${entry.signature} ${entry.description?.[locale] || ''}`
  return value.toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale))
}

function filterNode(node, query, locale, includePrivate, ancestorMatch = false) {
  if (!includePrivate && node.entry.visibility === 'private') return null
  const ownMatch = !query.trim() || entryMatches(node.entry, query, locale)
  const children = node.children
    .map((child) => filterNode(child, query, locale, includePrivate, ancestorMatch || ownMatch))
    .filter(Boolean)
  return ownMatch || ancestorMatch || children.length ? { ...node, children } : null
}

export function filterApiTree(
  nodes,
  { query = '', locale = 'en', kind = 'all', includePrivate = true } = {},
) {
  return nodes
    .filter((node) => kind === 'all' || node.entry.kind === kind)
    .map((node) => filterNode(node, query, locale, includePrivate))
    .filter(Boolean)
}

export function countMembers(node) {
  return node.children.reduce((count, child) => count + 1 + countMembers(child), 0)
}

function matchingDescendants(node, query, locale) {
  return node.children.flatMap((child) => [
    ...(entryMatches(child.entry, query, locale) ? [child.entry] : []),
    ...matchingDescendants(child, query, locale),
  ])
}

export function searchApiGroups(modules, query, locale = 'en') {
  if (!query.trim()) return []
  return modules.flatMap((module) =>
    buildApiTree(module.symbols).flatMap((node) => {
      const ownMatch = entryMatches(node.entry, query, locale)
      const members = matchingDescendants(node, query, locale)
      if (!ownMatch && !members.length) return []
      return [
        {
          entry: node.entry,
          module: module.name,
          anchorId: ownMatch ? node.entry.id : members[0].id,
          matchingMembers: members,
        },
      ]
    }),
  )
}
