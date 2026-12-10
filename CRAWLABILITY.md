# Public documentation access

`npm run build` syncs pinned reviewed documentation, builds the interactive
site, then emits JavaScript-free EN/TR HTML at `/en/docs/<id>/` and
`/tr/docs/<id>/`. Std modules live at `/<locale>/std/<module>/`, with members
nested under their owning type. Existing hash links remain compatible.

The static pages contain the complete document/API text, escaped code examples,
canonical and language-alternate links. The home HTML contains a crawlable
documentation entry point before React loads. `robots.txt` references the
generated `sitemap.xml`; `llms.txt` links to both HTML and raw Markdown plus
machine-readable std declarations. This makes the reference readable without
a browser runtime, but does not guarantee search ranking, immediate indexing
or model training. Google does not use `llms.txt` as an indexing directive;
see [Google's AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

Production origin defaults to `https://wio-web.vercel.app`; set
`WIO_SITE_ORIGIN` when deliberately changing the canonical public domain.
`WIO_DOCS_ROOT` supports a source-aligned local build before publishing a new
tag. Public deployment should use the committed immutable documentation pin
and matching published std baseline.

PR CI checks out the immutable documentation commit with only docs/std source
and uses the same local-source mode. This qualifies a coordinated release before
its public core tag exists, without silently reusing older std data. The bundled
API baseline and source digests still have to match.

Vercel's firewall configuration was read during this patch: no project-level
active/draft custom configuration was present. No security rule, deployment
protection, DDoS protection or challenge bypass was disabled. If future traffic
logs show verified AI assistants being blocked, review the targeted AI-assistant
managed rule rather than disabling all firewall protection. Inspect the actual
request response and Vercel logs before claiming a crawler block.

Acceptance: build/test canonical paths, visit EN/TR HTML without JavaScript,
verify sitemap URLs return complete content, and check robots/raw Markdown/API
responses after production deployment. A search owner can submit the sitemap
through the relevant search-console account separately.
