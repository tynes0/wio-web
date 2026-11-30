import { Localize } from './Locale.jsx'
import { useLocale } from './LocaleContext.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  docsCatalog,
  docsByCategory,
  getBlobDocUrl,
  getRawDocUrl,
  resolveDocumentationLink,
} from './docsCatalog.js'
import { renderMarkdown } from './markdown.js'
import { Arrow, NotFound } from './components.jsx'

function useContent(path, remote = '') {
  const [state, setState] = useState({
    path: '',
    status: 'loading',
    content: '',
  })
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        let response = await fetch(`/content/${path}`, {
          signal: controller.signal,
        })
        if ((!response.ok || response.headers.get('content-type')?.includes('text/html')) && remote)
          response = await fetch(remote, { signal: controller.signal })
        if (!response.ok || response.headers.get('content-type')?.includes('text/html'))
          throw new Error('Document unavailable')
        const content = await response.text()
        if (!controller.signal.aborted) setState({ path, status: 'ready', content })
      } catch {
        if (!controller.signal.aborted) setState({ path, status: 'error', content: '' })
      }
    }
    load()
    return () => controller.abort()
  }, [path, remote])
  return state.path === path ? state : { status: 'loading', content: '' }
}

export function Markdown({ content, sourcePath, headingIds }) {
  const html = useMemo(
    () =>
      renderMarkdown(content, {
        headingIds,
        resolveLink: (target) => resolveDocumentationLink(sourcePath, target),
      }),
    [content, sourcePath, headingIds],
  )
  return (
    <Localize>
      <article className="markdown-body" dangerouslySetInnerHTML={{ __html: html }} />
    </Localize>
  )
}

export function Docs({ id, anchor }) {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState('')
  const selected = docsCatalog.find((doc) => doc.id === id)
  const sourcePath = selected?.localizedPaths[locale] ?? 'missing'
  const state = useContent(sourcePath, selected ? getRawDocUrl(sourcePath) : '')
  const article = useRef()
  const [contents, setContents] = useState([])
  useEffect(() => {
    if (state.status === 'ready') {
      setContents(
        [...article.current.querySelectorAll('h2, h3')].map((heading) => ({
          id: heading.id,
          title: heading.textContent,
          level: heading.tagName,
        })),
      )
      if (anchor) document.getElementById(anchor)?.scrollIntoView()
    }
  }, [state.status, state.content, anchor, id, locale])
  if (!selected)
    return (
      <Localize>
        <NotFound />
      </Localize>
    )
  const groups = docsByCategory
    .map((group) => ({
      ...group,
      items: group.items.filter((doc) =>
        `${t(doc.title)} ${t(doc.description)} ${doc.title}`
          .toLocaleLowerCase(locale)
          .includes(query.toLocaleLowerCase(locale)),
      ),
    }))
    .filter((group) => group.items.length)
  return (
    <Localize>
      <div className="docs-layout section">
        <aside className="docs-sidebar">
          <a href="#docs/documentation-map" className="eyebrow">
            V1 reference
          </a>
          <label className="search-label">
            Find a document
            <input
              type="search"
              value={query}
              placeholder="Search documentation…"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <details className="docs-tree" open>
            <summary>Browse documentation</summary>
            {groups.map((group) => (
              <section key={group.category}>
                <h2>{group.category}</h2>
                {group.items.map((doc) => (
                  <a
                    href={`#docs/${doc.id}`}
                    key={doc.id}
                    aria-current={id === doc.id ? 'page' : undefined}
                  >
                    {doc.title}
                  </a>
                ))}
              </section>
            ))}
            {!groups.length && <p>No matching documents.</p>}
          </details>
        </aside>
        <div className="doc-content" key={id} ref={article}>
          <div className="doc-meta">
            <span className="eyebrow">{selected.category}</span>
            <a href={getBlobDocUrl(sourcePath)} target="_blank" rel="noreferrer">
              Source <Arrow />
            </a>
          </div>
          {state.status !== 'ready' && <p className="doc-description">{selected.description}</p>}
          {state.status === 'loading' && <p role="status">Loading document…</p>}
          {state.status === 'error' && (
            <div className="notice">
              <h1>Document temporarily unavailable.</h1>
              <p>The bundled copy and remote source could not be loaded.</p>
              <a href={getBlobDocUrl(sourcePath)}>Read it on GitHub →</a>
            </div>
          )}
          {state.status === 'ready' && (
            <Markdown
              content={state.content}
              sourcePath={sourcePath}
              headingIds={selected.headings}
            />
          )}
        </div>
        <aside className="table-of-contents">
          <span className="eyebrow">On this page</span>
          {contents.map((heading, index) => (
            <a
              key={index}
              className={heading.level === 'H3' ? 'nested' : ''}
              href={`#docs/${id}~${heading.id}`}
            >
              {heading.title}
            </a>
          ))}
        </aside>
      </div>
    </Localize>
  )
}
