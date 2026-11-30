import { useEffect, useMemo, useRef, useState } from 'react'
import { Localize } from './Locale.jsx'
import { useLocale } from './LocaleContext.js'
import { documentedWioVersion, documentationRef, repoUrl } from './docsCatalog.js'
import { stdModules } from './stdCatalog.js'
import { Arrow, Code, NotFound, PageIntro } from './components.jsx'
import { Select } from './Select.jsx'
import { buildApiTree, countMembers, filterApiTree, searchApiGroups } from './std-model.js'
import './std.css'

function useReference(path) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ path: '', status: 'loading' })
  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(`/content/${path}`, { signal: controller.signal })
        if (!response.ok || response.headers.get('content-type')?.includes('text/html'))
          throw Error('Reference unavailable')
        const data = await response.json()
        if (data.baseline !== documentedWioVersion) throw Error('Reference version mismatch')
        if (!controller.signal.aborted) setState({ path, status: 'ready', data })
      } catch (error) {
        if (!controller.signal.aborted) setState({ path, status: 'error', message: error.message })
      }
    }
    load()
    return () => controller.abort()
  }, [path, attempt])
  return {
    ...(state.path === path ? state : { status: 'loading' }),
    retry: () => setAttempt((value) => value + 1),
  }
}

const kindNames = {
  function: 'Function',
  method: 'Method',
  constructor: 'Constructor',
  destructor: 'Destructor',
  realm: 'Realm',
  object: 'Object',
  component: 'Component',
  interface: 'Interface',
  extension: 'Extension',
  field: 'Field',
  const: 'Constant',
  variable: 'Variable',
  type: 'Type alias',
  alias: 'Alias',
  enum: 'Enum',
  enum_case: 'Enum case',
  flagset: 'Flagset',
  flagset_case: 'Flagset case',
  flag: 'Flag',
  opaque: 'Opaque',
  attribute: 'Attribute',
}

function Entry({ node, module, locale, nested = false, searchTerm = '' }) {
  const { entry, children } = node
  const details = useRef(null)
  const [memberQuery, setMemberQuery] = useState('')
  const members = filterApiTree(children, { query: memberQuery, locale })
  useEffect(() => {
    if (searchTerm && details.current) details.current.open = true
  }, [searchTerm])
  const { t } = useLocale()
  const url = `${repoUrl}/blob/v${documentedWioVersion}/std/${module}.wio#L${entry.line}`
  return (
    <Localize>
      <details
        ref={details}
        className={`api-entry${nested ? ' nested' : ''}`}
        id={`api-${entry.id}`}
      >
        <summary>
          <span className="api-kind">{t(kindNames[entry.kind] || entry.kind)}</span>
          <code>{entry.signature}</code>
          <span className="api-visibility">
            {entry.visibility}
            {entry.development ? ' *' : ''}
          </span>
        </summary>
        <div className="api-entry-body">
          <p className="eyebrow">
            {entry.owner || 'Global declaration'} · <a href={url}>Source ↗ L{entry.line}</a>
          </p>
          <p>{entry.description[locale]}</p>
          {entry.development && <p className="notice">{entry.development[locale]}</p>}
          {entry.compatibility && (
            <p className="fine">
              Current compatibility spelling. Its signature is preserved until the std migration
              actually lands.
            </p>
          )}
          {entry.nativeSymbol && (
            <p className="fine">
              Native symbol: <code>{entry.nativeSymbol}</code>
            </p>
          )}
          {entry.attributes && <Code code={entry.attributes} title="Attributes and modifiers" />}
          {!!entry.genericParameters?.length && (
            <p>
              Generic parameters: <code>{entry.genericParameters.join(', ')}</code>
            </p>
          )}
          {!!entry.parameters?.length && (
            <>
              <h3>Parameters</h3>
              <div className="table-scroll">
                <table className="api-parameters">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type / default</th>
                      <th>Contract</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entry.parameters.map((parameter, index) => (
                      <tr key={index}>
                        <td>
                          <code>{parameter.name}</code>
                        </td>
                        <td>
                          <code>{parameter.type}</code>
                          {parameter.default !== null && (
                            <>
                              <br />
                              <span>Default: </span>
                              <code>{parameter.default}</code>
                            </>
                          )}
                        </td>
                        <td>
                          {parameter.description[locale]}
                          {parameter.attributes.map((attribute) => (
                            <code className="parameter-attribute" key={attribute}>
                              {attribute}
                            </code>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {entry.returnContract &&
            !['attribute', 'constructor', 'destructor'].includes(entry.kind) && (
              <>
                <h3>Return and failure</h3>
                <p>
                  <code>{entry.returnType}</code> — {entry.returnContract[locale]}
                </p>
              </>
            )}
          <h3>Usage pattern</h3>
          <p className="fine">
            Provide values of the declared parameter types and a receiver of the documented owner
            type. This pattern is not a standalone program.
          </p>
          <Code code={entry.usage} title="Call or access pattern" />
          {entry.implementation && (
            <details className="api-implementation">
              <summary>Declaration and implementation</summary>
              <p className="fine">
                Source fragment from the current std. Native bodies live behind the mapped symbol;
                this fragment is not a complete program.
              </p>
              <Code code={entry.implementation} title={`${module}.wio / L${entry.line}`} />
            </details>
          )}
          {!!children.length && (
            <section className="api-members" aria-label={t('Members')}>
              <h3>Members / {countMembers(node)}</h3>
              {children.length > 8 && (
                <label className="search-label">
                  Search members
                  <input
                    type="search"
                    value={memberQuery}
                    placeholder="Member name or signature…"
                    onChange={(event) => setMemberQuery(event.target.value)}
                  />
                </label>
              )}
              {members.map((child) => (
                <Entry
                  key={child.entry.id}
                  node={child}
                  module={module}
                  locale={locale}
                  nested
                  searchTerm={memberQuery || searchTerm}
                />
              ))}
              {!members.length && <p>No matching members.</p>}
            </section>
          )}
        </div>
      </details>
    </Localize>
  )
}

export function Std({ id = '', anchor = '' }) {
  const { locale, t } = useLocale()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState({ id: '', query: '', kind: 'all' })
  const apiQuery = filter.id === id ? filter.query : ''
  const kind = filter.id === id ? filter.kind : 'all'
  const [includePrivate, setIncludePrivate] = useState(true)
  const [limit, setLimit] = useState(80)
  const selected = stdModules.find((module) => module.name === id)
  const index = useReference('std-api/index.json')
  const reference = useReference(selected ? `std-api/${selected.name}.json` : null)
  const metadata = useMemo(() => index.data?.modules || [], [index.data])
  const module = reference.data
  const normalize = (value) => value.toLocaleLowerCase(locale)
  const shownModules = stdModules.filter((item) => {
    const data = metadata.find((candidate) => candidate.name === item.name)
    return (
      normalize(
        `${item.name} ${t(item.category)} ${data?.overview[locale] || ''} ${data?.notes[locale] || ''}`,
      ).includes(normalize(query)) ||
      data?.symbols.some((symbol) =>
        normalize(`${symbol.qualified} ${symbol.signature}`).includes(normalize(query)),
      )
    )
  })
  const matches = useMemo(() => searchApiGroups(metadata, query, locale), [metadata, query, locale])
  const tree = useMemo(() => buildApiTree(module?.entries || []), [module])
  const entries = filterApiTree(tree, { query: apiQuery, locale, kind, includePrivate })
  useEffect(() => {
    if (reference.status !== 'ready' || !anchor) return
    const target = document.getElementById(anchor)
    for (let parent = target; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true
    }
    target?.scrollIntoView()
  }, [reference.status, anchor, id])
  if (id && !selected) return <NotFound />
  return (
    <Localize>
      <>
        {!selected && (
          <PageIntro
            label={`${t('Standard library')} / ${documentedWioVersion}`}
            title="The complete current std."
          >
            Find every declaration, its owner, parameters, return contract and usage. Current APIs
            remain distinct from the target-v1 standardization plan.
          </PageIntro>
        )}
        <section className="section std-library">
          <p className="notice">
            Current std source, not future signatures. Option/Try compatibility APIs remain visible.
            Bracket attributes are used in documentation; no library implementation is changed by
            this reference.
          </p>
          <div className="std-layout">
            <aside className="std-sidebar">
              <label className="search-label">
                Find a module or symbol
                <input
                  type="search"
                  placeholder="Sha256, ReadLine, ResultError…"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setLimit(80)
                  }}
                />
              </label>
              <a href="#std" className="text-link">
                All modules →
              </a>
              {[...new Set(shownModules.map((item) => item.category))].map((category) => (
                <div key={category}>
                  <h2>{category}</h2>
                  {shownModules
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <a
                        key={item.name}
                        aria-current={id === item.name ? 'page' : undefined}
                        href={`#std/${item.name}`}
                      >
                        std::{item.name}
                        <Arrow />
                      </a>
                    ))}
                </div>
              ))}
              {!shownModules.length && <p>No matching modules.</p>}
            </aside>
            <div className="std-detail">
              {selected ? (
                <>
                  <p className="fine">
                    <a href="#std">Standard library</a> / {selected.name} / {documentedWioVersion}
                  </p>
                  <h1>std::{selected.name}</h1>
                  {reference.status === 'loading' && <p role="status">Loading API reference…</p>}
                  {reference.status === 'error' && (
                    <div className="notice" role="alert">
                      <p>The current API reference could not be loaded.</p>
                      <button onClick={reference.retry}>Try again</button>
                    </div>
                  )}
                  {module && (
                    <>
                      <p>{module.overview[locale]}</p>
                      <p className="notice">{module.notes[locale]}</p>
                      <Code code={`use std::${selected.name};`} title="Import" />
                      <p className="fine">
                        The import path and declaration realm can differ. Use the qualified owner
                        shown on each entry.
                      </p>
                      {!!module.nativeHeaders.length && (
                        <p>
                          Native headers: <code>{module.nativeHeaders.join(', ')}</code>
                        </p>
                      )}
                      <h2>Usage example</h2>
                      {module.development && <p className="notice">{module.development[locale]}</p>}
                      {module.examples.map((example) => (
                        <div key={example.sourcePath}>
                          <Code
                            code={example.code}
                            title={`${selected.name}-example.wio`}
                            download
                          />
                          <a
                            className="fine"
                            href={`${repoUrl}/blob/${example.sourcePath.startsWith('docs/') ? documentationRef : `v${documentedWioVersion}`}/${example.sourcePath}`}
                          >
                            Example source ↗
                          </a>
                        </div>
                      ))}
                      <h2>API reference / {tree.length}</h2>
                      <p className="fine">Declared realms: <code>{module.entries.filter((entry) => entry.kind === 'realm').map((entry) => entry.qualified).join(', ')}</code></p>
                      <p className="fine">
                        Members are grouped inside their declaring type, not repeated as independent
                        entries.
                      </p>
                      <div className="api-controls">
                        <label className="search-label">
                          Find a declaration
                          <input
                            type="search"
                            value={apiQuery}
                            placeholder="Method, parameter, return type…"
                            onChange={(event) => setFilter({ id, query: event.target.value, kind })}
                          />
                        </label>
                        <label className="search-label">
                          Declaration kind
                          <Select
                            label="Declaration kind"
                            value={kind}
                            onChange={(value) => setFilter({ id, query: apiQuery, kind: value })}
                            options={[
                              { value: 'all', label: 'All' },
                              ...[...new Set(tree.map((node) => node.entry.kind))].map((item) => ({
                                value: item,
                                label: kindNames[item] || item,
                              })),
                            ]}
                          />
                        </label>
                        <label className="api-check">
                          <input
                            type="checkbox"
                            checked={includePrivate}
                            onChange={(event) => setIncludePrivate(event.target.checked)}
                          />{' '}
                          Include private declarations
                        </label>
                      </div>
                      <p className="fine">
                        Visibility is source visibility, not an SDK export promise. Private and
                        compatibility entries are labelled; a declaration alone does not prove every
                        instantiation is supported.
                      </p>
                      {entries.map((node) => (
                        <Entry
                          key={node.entry.id}
                          node={node}
                          module={selected.name}
                          locale={locale}
                          searchTerm={apiQuery}
                        />
                      ))}
                      {!entries.length && <p>No matching declarations.</p>}
                      <p className="fine">
                        <a
                          href={`${repoUrl}/blob/v${documentedWioVersion}/std/${selected.name}.wio`}
                        >
                          View source ↗
                        </a>{' '}
                        · <a href="#docs/builtin-methods">Built-in members ↗</a>
                      </p>
                    </>
                  )}
                </>
              ) : (
                <>
                  <h2>Browse by module or search every symbol.</h2>
                  {index.status === 'loading' && <p role="status">Loading API reference…</p>}
                  {index.status === 'error' && (
                    <div className="notice">
                      <p>The current API reference could not be loaded.</p>
                      <button onClick={index.retry}>Try again</button>
                    </div>
                  )}
                  {index.data && (
                    <p>
                      {metadata.length} modules · {index.data.declarations} source declarations ·
                      English / Türkçe
                    </p>
                  )}
                  {query.trim() ? (
                    <>
                      <h3>Matching symbols / {matches.length}</h3>
                      {matches.slice(0, limit).map((symbol) => (
                        <a
                          className="api-search-result"
                          href={`#std/${symbol.module}~api-${symbol.anchorId}`}
                          key={`${symbol.module}:${symbol.entry.id}`}
                        >
                          <small>
                            {t(kindNames[symbol.entry.kind] || symbol.entry.kind)} · {symbol.module}
                          </small>
                          <code>{symbol.entry.signature}</code>
                          <span>{symbol.entry.qualified}</span>
                          {!!symbol.matchingMembers.length && (
                            <small>Matching members: {symbol.matchingMembers.length}</small>
                          )}
                        </a>
                      ))}
                      {matches.length > limit && (
                        <button
                          className="button secondary"
                          onClick={() => setLimit((value) => value + 80)}
                        >
                          Show more
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="recipe-grid">
                      {metadata.map((item) => (
                        <a className="recipe-tile" href={`#std/${item.name}`} key={item.name}>
                          <span className="eyebrow">
                            std::{item.name} / {item.count}
                          </span>
                          <p>{item.overview[locale]}</p>
                          <Arrow />
                        </a>
                      ))}
                    </div>
                  )}
                  <p>
                    <a href="#docs/std">Standard library guide →</a>{' '}
                    <a href="#docs/builtin-methods">Built-in members ↗</a>
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      </>
    </Localize>
  )
}
