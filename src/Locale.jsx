import { Children, cloneElement, useCallback, isValidElement, useEffect, useState } from 'react'
import { chooseLocale, translateText } from './localization.js'
import { turkish } from './translations.js'
import { LocaleContext, useLocale } from './LocaleContext.js'
import { Select } from './Select.jsx'

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    let saved = ''
    try {
      saved = localStorage.getItem('wio-language') || ''
    } catch {
      /* storage may be disabled */
    }
    return chooseLocale(location.search, saved)
  })
  useEffect(() => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem('wio-language', locale)
    } catch {
      /* browsing still works */
    }
    const url = new URL(location.href)
    url.searchParams.set('lang', locale)
    history.replaceState(null, '', url)
  }, [locale])
  const t = useCallback((value) => translateText(value, locale, turkish), [locale])
  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
  )
}

// Translate React text before reconciliation, never mutate the live DOM. Code
// and already-localized Markdown are intentionally left untouched.
export function Localize({ children }) {
  const { t } = useLocale()
  function visit(node) {
    if (typeof node === 'string') return t(node)
    if (!isValidElement(node)) return node
    if (node.props.dangerouslySetInnerHTML) return node
    const preserveContent = ['pre', 'code', 'script', 'style'].includes(node.type)
    const props = {}
    for (const key of ['title', 'label', 'description', 'placeholder', 'aria-label', 'alt']) {
      if (typeof node.props[key] === 'string') props[key] = t(node.props[key])
    }
    if (!preserveContent && node.props.children !== undefined)
      props.children = Children.map(node.props.children, visit)
    return cloneElement(node, props)
  }
  return Children.map(children, visit)
}

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLocale()
  return (
    <label className="language-switch">
      <span className="sr-only">{t('Site language')}</span>
      <Select
        label="Site language"
        value={locale}
        onChange={setLocale}
        options={[
          { value: 'en', label: 'EN' },
          { value: 'tr', label: 'TR' },
        ]}
        compact
      />
    </label>
  )
}

export function ReferenceStatus() {
  const { t } = useLocale()
  return (
    <aside className="reference-status" aria-label={t('V1 reference')}>
      <strong>{t('V1 reference')}</strong>
      <span>
        {t(
          '* Development is ongoing. Marked features may be unavailable or only partially implemented.',
        )}
      </span>
      <a href="#docs/status">{t('Read the status guide')} ↗</a>
    </aside>
  )
}
