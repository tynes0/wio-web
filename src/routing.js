export function readRoute(hash = globalThis.location?.hash ?? '') {
  const [path, anchor = ''] = hash.replace(/^#/, '').split('~', 2)
  const [page = 'home', id = ''] = path.split('/')
  if (page === 'getting-started') return { page: 'docs', id: 'getting-started', anchor }
  if (['home', 'download', 'releases', 'examples', 'docs', 'std'].includes(page)) {
    return {
      page,
      id: page === 'docs' ? canonicalDocId(id || 'getting-started') : id,
      anchor,
    }
  }
  return { page: path ? 'not-found' : 'home', id: '', anchor: '' }
}
import { canonicalDocId } from './docsCatalog.js'
