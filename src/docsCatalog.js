import reference from './reference-data.js'

export const repoOwner = 'tynes0'
export const repoName = 'wio'
export const repoUrl = `https://github.com/${repoOwner}/${repoName}`
export const releaseApiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/releases/latest`
export const releasesApiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/releases?per_page=100`
export const latestReleaseUrl = `${repoUrl}/releases/latest`
// Download/std baseline and reference target are deliberately independent.
export const documentedWioVersion = reference.implementationBaseline
export const referenceTargetVersion = reference.target
export const documentationRef = '1027abe03509c44527e0a0132fa857c084e9e837'
export const docsCatalog = reference.documents
export const categoryOrder = [
  'Start',
  'Language',
  'Runtime',
  'Integration',
  'Tools',
  'Reference',
  'Support',
]
export const docsByCategory = categoryOrder.map((category) => ({
  category,
  items: docsCatalog.filter((doc) => doc.category === category),
}))

export const canonicalDocId = (id) => reference.aliases[id] || id

export function getRawDocUrl(sourcePath) {
  return `https://raw.githubusercontent.com/${repoOwner}/${repoName}/${documentationRef}/${sourcePath}`
}

export function getBlobDocUrl(sourcePath) {
  return `${repoUrl}/blob/${documentationRef}/${sourcePath}`
}

function normalizeRepoPath(sourcePath, targetPath) {
  const base = sourcePath.slice(0, sourcePath.lastIndexOf('/') + 1)
  const normalized = []
  for (const part of `${base}${targetPath}`.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') normalized.pop()
    else normalized.push(part)
  }
  return normalized.join('/')
}

function findDocument(sourcePath) {
  return (
    docsCatalog.find((doc) => Object.values(doc.localizedPaths).includes(sourcePath)) ||
    docsCatalog.find((doc) => doc.id === reference.paths[sourcePath])
  )
}

export function resolveDocumentationLink(sourcePath, target) {
  const trimmed = target.trim()
  if (/^(https?:|mailto:)/i.test(trimmed)) return { href: trimmed, external: true }
  if (trimmed.startsWith('#')) {
    const current = findDocument(sourcePath)
    return { href: current ? `#docs/${current.id}~${trimmed.slice(1)}` : trimmed, external: false }
  }
  const [pathPart, fragment = ''] = trimmed.split('#', 2)
  const normalized = normalizeRepoPath(sourcePath, pathPart)
  const internal = findDocument(normalized)
  if (internal)
    return { href: `#docs/${internal.id}${fragment ? `~${fragment}` : ''}`, external: false }
  return { href: `${getBlobDocUrl(normalized)}${fragment ? `#${fragment}` : ''}`, external: true }
}
