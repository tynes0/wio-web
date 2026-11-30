export const locales = ['en', 'tr']

export function chooseLocale(search = '', saved = '') {
  const requested = new URLSearchParams(search).get('lang')
  return locales.includes(requested) ? requested : locales.includes(saved) ? saved : 'en'
}

export function translateText(value, locale, dictionary) {
  if (locale !== 'tr' || typeof value !== 'string') return value
  const key = value.replace(/\s+/g, ' ').trim()
  const translated = dictionary[key]
  if (translated === undefined) {
    const copy = key.match(/^Copy (.+)$/)
    if (copy) return `${copy[1]} kopyala`
    const source = key.match(/^(.+) source code$/)
    if (source) return `${source[1]} kaynak kodu`
    const preview = key.match(/^Explore (.+) →$/)
    if (preview) return `${translateText(preview[1], locale, dictionary)} bölümünü incele →`
    const unavailable = key.match(
      /^No verified (\S+) (\S+) binary is listed in the current release\. We won’t give you an installer for the wrong platform\.$/,
    )
    if (unavailable)
      return `Mevcut sürümde doğrulanmış ${unavailable[1]} ${unavailable[2]} çıktısı yok. Yanlış platform için kurulum programı sunmuyoruz.`
    return value
  }
  const leading = value.match(/^\s*/)[0]
  const trailing = value.match(/\s*$/)[0]
  return leading + translated + trailing
}
