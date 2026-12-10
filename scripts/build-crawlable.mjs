import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { docsCatalog, documentedWioVersion, documentationRef } from '../src/docsCatalog.js'
import { renderMarkdown } from '../src/markdown.js'
import { buildApiTree } from '../src/std-model.js'

export function escapeHtml(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function documentationUrl(origin, locale, id) {
  if (!['en', 'tr'].includes(locale) || !/^[a-z0-9-]+$/.test(id))
    throw new Error('Invalid documentation route')
  return `${origin}/${locale}/docs/${id}/`
}

export function resolveDocumentLink(href, sourcePath, locale, origin, catalog = docsCatalog) {
  if (/^(https?:\/\/|mailto:|#)/i.test(href)) return { href, external: !href.startsWith('#') }
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return { href: '', external: false }
  const [file, anchor = ''] = href.split('#', 2)
  const normalized = path.posix.normalize(path.posix.join(path.posix.dirname(sourcePath), file))
  const doc = catalog.find((item) => Object.values(item.localizedPaths).includes(normalized))
  if (doc) return { href: documentationUrl(origin, locale, doc.id) + (anchor ? `#${anchor}` : ''), external: false }
  return { href: `https://github.com/tynes0/wio/blob/${documentationRef}/${normalized}${anchor ? `#${anchor}` : ''}`, external: true }
}

const css = `:root{color-scheme:light;font-family:Inter,system-ui,sans-serif;color:#242523;background:#eeede9}
*{box-sizing:border-box}body{margin:0}a{color:inherit;text-underline-offset:4px}a:hover{color:#536747}
header,footer{padding:1.4rem max(1.2rem,calc((100% - 1280px)/2));border-bottom:1px solid #ccc}
header{display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap}header a:first-child{font-weight:800;font-size:1.6rem;text-decoration:none}
.layout{max-width:1280px;margin:auto;display:grid;grid-template-columns:230px minmax(0,1fr);gap:3rem;padding:2rem 1.2rem 5rem}
aside{font-size:.85rem}aside a{display:block;padding:.35rem 0;text-decoration:none}main{min-width:0;line-height:1.75}
h1,h2,h3{line-height:1.2;letter-spacing:-.025em}h1{font-size:clamp(2rem,5vw,3.5rem)}h2{margin-top:2.4rem}
pre{overflow:auto;padding:1.2rem;background:#222421;color:#eeede9;border:1px solid #454641;line-height:1.6}
code{font-family:Consolas,monospace}p code,li code{background:#dfdfd8;padding:.1rem .25rem}table{border-collapse:collapse;display:block;overflow:auto}
th,td{border:1px solid #c8c8bf;text-align:left;padding:.65rem}article article{margin-left:1rem;padding-left:1rem;border-left:1px solid #c8c8bf}
.notice{padding:1rem;border:1px solid #bbbdb0;background:#e5e6dc}.meta{color:#66685f;font-size:.85rem}
@media(max-width:760px){.layout{grid-template-columns:1fr;gap:1rem}aside{max-height:12rem;overflow:auto}header{gap:1rem}}`

export async function generateCrawlableSite({ outputDir, contentDir, origin = 'https://wio-web.vercel.app' }) {
  origin = new URL(origin).origin
  const urls = new Set([`${origin}/`])
  const emit = async (relative, text) => {
    const destination = path.join(outputDir, relative)
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, text)
  }
  const nav = (locale) => docsCatalog.map((doc) =>
    `<a href="${documentationUrl(origin, locale, doc.id)}">${escapeHtml(locale === 'tr' ? doc.titleTr : doc.title)}</a>`).join('')
  const shell = ({ title, description, locale, route, body, counterpart }) => {
    const canonical = `${origin}/${locale}/${route}/`
    urls.add(canonical)
    return `<!doctype html><html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} — Wio</title><meta name="description" content="${escapeHtml(description)}"><link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${origin}/en/${route}/"><link rel="alternate" hreflang="tr" href="${origin}/tr/${route}/">
<meta property="og:title" content="${escapeHtml(title)} — Wio"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}">
<link rel="icon" href="/wio-logo.png"><link rel="stylesheet" href="/reference.css"></head><body>
<header><a href="/">wio</a><a href="/${locale}/docs/">${locale === 'tr' ? 'Belgeler' : 'Documentation'}</a><a href="/${locale}/std/">Std</a><a href="/?lang=${locale}#download">${locale === 'tr' ? 'İndir' : 'Download'}</a><a href="${counterpart}">${locale === 'tr' ? 'English' : 'Türkçe'}</a></header>
<div class="layout"><aside aria-label="${locale === 'tr' ? 'Belgeler' : 'Documentation'}">${nav(locale)}</aside><main>
<p class="meta">Wio ${documentedWioVersion} · ${locale === 'tr' ? 'Güncel başvuru' : 'Current reference'}</p>
<p class="notice">${locale === 'tr' ? '* işaretli v1 özellikleri geliştirme aşamasındadır; mevcut sürümde tamamen veya kısmen desteklenmeyebilir.' : 'Features marked * describe the v1 contract under development; the current release may support them partially or not yet.'}</p>
${body}</main></div><footer><a href="/llms.txt">${locale === 'tr' ? 'AI / düz metin belge dizini' : 'AI / plain-text documentation index'}</a> · <a href="https://github.com/tynes0/wio">GitHub</a></footer></body></html>`
  }
  await emit('reference.css', css)
  const modules = JSON.parse(await readFile(path.join(contentDir, 'std.json'), 'utf8'))
  for (const locale of ['en', 'tr']) {
    const other = locale === 'en' ? 'tr' : 'en'
    for (const doc of docsCatalog) {
      const source = await readFile(path.join(contentDir, doc.localizedPaths[locale]), 'utf8')
      const route = `docs/${doc.id}`
      await emit(`${locale}/${route}/index.html`, shell({
        locale, route, title: locale === 'tr' ? doc.titleTr : doc.title,
        description: locale === 'tr' ? doc.descriptionTr : doc.description,
        counterpart: `/${other}/${route}/`,
        body: renderMarkdown(source, { resolveLink: (href) => resolveDocumentLink(href, doc.localizedPaths[locale], locale, origin) }),
      }))
    }
    await emit(`${locale}/docs/index.html`, shell({
      locale, route: 'docs', title: locale === 'tr' ? 'Wio belgeleri' : 'Wio documentation',
      description: locale === 'tr' ? 'Dil, native entegrasyon, VM, application ve standart kütüphane başvurusu.' : 'Language, native integration, VM, application and standard library reference.',
      counterpart: `/${other}/docs/`, body: `<h1>${locale === 'tr' ? 'Wio belgeleri' : 'Wio documentation'}</h1>${nav(locale)}`,
    }))
    await emit(`${locale}/std/index.html`, shell({
      locale, route: 'std', title: locale === 'tr' ? 'Standart kütüphane' : 'Standard library',
      description: locale === 'tr' ? 'Güncel Wio standart kütüphane modülleri ve API imzaları.' : 'Current Wio standard library modules and API signatures.',
      counterpart: `/${other}/std/`, body: `<h1>${locale === 'tr' ? 'Standart kütüphane' : 'Standard library'}</h1><ul>` + modules.map((name) =>
        `<li><a href="/${locale}/std/${name}/">${escapeHtml(name)}</a></li>`).join('') + '</ul>',
    }))
    for (const name of modules) {
      if (!/^[a-zA-Z0-9_-]+$/.test(name)) throw new Error('Invalid std module name')
      const api = JSON.parse(await readFile(path.join(contentDir, 'std-api', name + '.json'), 'utf8'))
      const renderNodes = (nodes) => nodes.map(({ entry, children }) => `<article id="${escapeHtml(entry.id)}">
<h2>${escapeHtml(entry.name)}</h2><p class="meta">${escapeHtml(entry.kind)} · ${escapeHtml(entry.qualified)}</p>
<pre><code>${escapeHtml(entry.signature)}</code></pre><p>${escapeHtml(entry.description?.[locale])}</p>
${entry.usage ? `<pre><code>${escapeHtml(entry.usage)}</code></pre>` : ''}${renderNodes(children)}</article>`).join('')
      const examples = api.examples.map((example) => `<pre><code>${escapeHtml(typeof example === 'string' ? example : example.code ?? example.source ?? '')}</code></pre>`).join('')
      await emit(`${locale}/std/${name}/index.html`, shell({
        locale, route: `std/${name}`, title: `Std: ${name}`, description: api.overview?.[locale] ?? `Wio ${name} API`,
        counterpart: `/${other}/std/${name}/`, body: `<h1>${escapeHtml(name)}</h1><p>${escapeHtml(api.overview?.[locale])}</p><p>${escapeHtml(api.notes?.[locale])}</p>${renderNodes(buildApiTree(api.entries))}<h2>${locale === 'tr' ? 'Örnekler' : 'Examples'}</h2>${examples}`,
      }))
    }
  }
  const home = path.join(outputDir, 'index.html')
  let html = await readFile(home, 'utf8')
  const intro = `<main><h1>Wio programming language</h1><p>Native C++ integration and a bytecode VM with a shared language frontend.</p><nav><a href="/en/docs/">English documentation</a> · <a href="/tr/docs/">Türkçe belgeler</a> · <a href="/en/std/">Standard library</a> · <a href="/#download">Download Wio</a></nav></main>`
  html = html.replace('<div id="root"></div>', `<div id="root">${intro}</div>`)
    .replace('</head>', `<link rel="canonical" href="${origin}/"></head>`)
  await writeFile(home, html)
  await emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
  await emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map((url) => `<url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`)
  await emit('llms.txt', `# Wio\n\nCurrent implementation baseline: ${documentedWioVersion}.\nFeatures marked * in the documentation describe work in progress, not guaranteed current support.\nThese HTML and Markdown documents require no JavaScript or sign-in.\n\n## Documentation\n${docsCatalog.map((doc) => `- [${doc.title}](${documentationUrl(origin, 'en', doc.id)}): ${doc.description}\n  - [Markdown](${origin}/content/${doc.localizedPaths.en})\n  - [Türkçe](${documentationUrl(origin, 'tr', doc.id)})`).join('\n')}\n\n## Standard library\n- [Module index](${origin}/en/std/)\n- [Machine-readable declarations](${origin}/content/std-api/index.json)\n\n## Releases\n- [Published release metadata](${origin}/content/releases.json)\n- [Source and releases](https://github.com/tynes0/wio)\n`)
  return { pages: urls.size, origin }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(await generateCrawlableSite({
    outputDir: fileURLToPath(new URL('../dist/', import.meta.url)),
    contentDir: fileURLToPath(new URL('../public/content/', import.meta.url)),
    origin: process.env.WIO_SITE_ORIGIN,
  }))
}
