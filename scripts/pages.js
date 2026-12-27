// Runs after the build. Saves an HTML file for every page with its own title and description, so that
// link previews and search engines see the right text, and unknown addresses get a real 404 answer.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { notFound, pages } from '../src/data/pages.js'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL // set by Vercel
const site = (process.env.SITE_URL || (host ? `https://${host}` : '')).replace(/\/$/, '')
const base = readFileSync('dist/index.html', 'utf8')
const safe = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function html({ path, title, description }) {
  const put = (text, find, value) => {
    if (!find.test(text)) throw new Error(`index.html has no ${find}`)
    return text.replace(find, (_, before, after) => before + safe(value) + after)
  }
  let page = put(base, /(<title>)[^<]*(<\/title>)/, title)
  page = put(page, /(property="og:title" content=")[^"]*(")/, title)
  page = put(page, /(name="description" content=")[^"]*(")/, description)
  page = put(page, /(property="og:description" content=")[^"]*(")/, description)
  if (!path) return put(page, /(name="robots" content=")[^"]*(")/, 'noindex')
  if (!site) return page
  page = put(page, /(property="og:image" content=")[^"]*(")/, `${site}/og.jpg`)
  return page.replace('</head>', `  <link rel="canonical" href="${site}${path}" />\n    <meta property="og:url" content="${site}${path}" />\n  </head>`)
}

for (const page of [...pages, notFound]) {
  const file = `dist${page.path === '/' ? '/index' : page.path || '/404'}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html(page))
}
if (site) {
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`)
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
}
console.log(`${pages.length} pages and 404.html saved${site ? ` for ${site}` : '. No site address yet, so no sitemap'}`)
