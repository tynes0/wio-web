# Search discovery and crawler acceptance

This operational record concerns the public Wio website, not compiler behavior
or a promise that every search engine or AI product has indexed it.

## Qualification: 2026-12-12

- Production: https://wio-web.vercel.app/ . Source change: `ddaed58` via PR #43.
- Google Search Console URL-prefix ownership was verified using Google's HTML
  verification file. Keep `public/googlecf2a2510ac12babe.html` deployed permanently;
  removing it can invalidate ownership. It is intentionally a public asset, not
  an API credential. Two focused tests protect the asset and homepage metadata.
- The production build passed 52 web tests and generated 225 crawlable pages.
- Google accepted and successfully processed `/sitemap.xml`, discovering 225
  pages. An initial list row briefly said it could not fetch the file; the
  authoritative detail result subsequently reported successful processing.
- Homepage URL Inspection initially reported "Discovered - currently not
  indexed". This is not an indexed/search-visible receipt.
- Google's real live inspection at 07:10 Europe/Istanbul succeeded with its
  smartphone inspection tool: crawling allowed, page fetch successful, indexing
  allowed, declared canonical `https://wio-web.vercel.app/`.
- A manual request to index the homepage was rejected with Google's daily quota
  message. It was NOT accepted. Do not repeatedly submit, change accounts or
  attempt to bypass the limit. The accepted sitemap remains a normal discovery
  path; retry the ordinary request later when the service allows it.
- Read-only Vercel bot-management inspection reported AI Bots `allow`, Bot
  Protection `off`. Full firewall status showed no project custom/IP block
  rules, no attack challenge mode and no unpublished firewall changes. No
  security protection was disabled or weakened during this work.
- HTTP checks returned the exact verification body and the new programming-
  language homepage title. Static HTML, Markdown, robots, sitemap and llms.txt
  are public. A bot-name User-Agent test alone is not authentic crawler proof.
- Vercel's recent traffic view showed allowed traffic, including Google crawler
  labels. Bot labels alone are not proof of a specific vendor's identity; some
  earlier probes deliberately used bot-name User-Agents. Google's live test is
  the independent authenticated crawler receipt here.
- The current chat's web-research tool still returned a generic inaccessible
  error for direct Wio URLs. It also failed on a raw GitHub document. No Vercel
  block was established from that error; cross-product AI retrieval is not
  claimed qualified by successful browser/HTTP checks.

## Routine maintenance

1. Preserve the verification asset across builds/deployments and domain moves.
2. Inspect the Search Console indexing report and submitted sitemap. A successful
   live test establishes eligibility/retrieval, not indexing or search ranking.
3. For access problems, use real request evidence before modifying a firewall.
   Current CLI read-only commands are `vercel firewall status --json`,
   `vercel firewall bot-management --json` and `vercel firewall traffic list`.
   The older globally installed CLI did not provide these commands; the official
   current CLI was used through temporary `npx --yes vercel@latest` execution,
   without replacing the global installation or changing firewall rules.
4. Do not publish private account data, authentication tokens or raw client IP
   logs in issue reports. Keep public receipts limited to result, URL and date.
5. `llms.txt` helps an agent that already reaches the website. It does not submit
   the site to search indexes, train a model or guarantee AI citation.

## Independent model test protocol

Use 3-4 products/models with actual web research enabled. Start a fresh chat for
each trial, without this conversation, project memory, author name or a supplied
site URL. Record product/model, date and whether web access was enabled. Do not
claim these independent trials have already been run.

### A. Blind discovery

Use the same prompt in every fresh chat:

> Wio programlama dili nedir? Web'de araştırıp resmi sitesini ve kaynak kodu
> deposunu bul. Hangi problemi çözmeye çalıştığını, native/VM yaklaşımını ve
> mevcut sürümünü kaynak bağlantılarıyla açıkla. Aynı isimli farklı ürünlerle
> karıştırma; bulamadığın bilgiyi tahmin etme.

Score whether it discovers the actual language, cites official sources, reports
the correct current version and distinguishes implemented behavior from starred
v1 plans. A correct "not found" is an honest discovery failure, not success.

### B. Direct retrieval (separate fresh chat)

If A fails, diagnose access separately rather than secretly counting a supplied
link as blind discovery:

> https://wio-web.vercel.app/llms.txt adresini ve oradaki resmi başlangıç belgesini
> aç. Belgedeki Hello World örneğini ve çalıştırma komutunu kaynak bağlantısıyla
> aktar. Adresi okuyamıyorsan bunu açıkça söyle; kod veya bilgi uydurma.

Record separately: discovery failure, retrieval failure, wrong source, invented
syntax, unsupported capability claim, or successful source-grounded answer.
Successful B does not turn failed A into a discovery pass. Indexing/crawler
updates can take time; keep timestamps so later runs can be compared fairly.

## References

- [Google: request crawling/indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Google: verify crawler requests](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests)
- [Vercel: bot management](https://vercel.com/docs/bot-management)
