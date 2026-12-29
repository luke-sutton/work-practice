// After a build, checks that every link inside the site goes to a page and a heading that exist.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export default function checkLinks() {
  return {
    name: 'check-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir), pages = new Map(), bad = new Set()
        for (const file of readdirSync(root, { recursive: true })) {
          if (!file.endsWith('index.html')) continue
          const html = readFileSync(root + file, 'utf8')
          const url = `/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`
          pages.set(url, { html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)) })
        }
        for (const [url, { html }] of pages) {
          for (const [, link] of html.matchAll(/<a [^>]*href="([/#][^"]*)"/g)) {
            const [path, id] = link.split('#'), page = pages.get(path || url)
            if (!page || (id && !page.ids.has(decodeURIComponent(id)))) bad.add(`${url} links to ${link}`)
          }
        }
        if (bad.size) throw new Error(`These links go nowhere:\n  ${[...bad].join('\n  ')}`)
        logger.info(`Every link works on ${pages.size} pages`)
      },
    },
  }
}
