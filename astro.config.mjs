import { unified } from '@astrojs/markdown-remark'
import mdx from '@astrojs/mdx'
import { defineConfig } from 'astro/config'
import checkLinks from './src/lib/check-links.mjs'
import highlight, { sameFile, tidyCode } from './src/lib/highlight.mjs'

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [mdx(), checkLinks()],
  markdown: {
    syntaxHighlight: false,   // src/lib/highlight.mjs does it instead
    processor: unified({
      smartypants: false,
      remarkPlugins: [tidyCode, sameFile],
      rehypePlugins: [highlight],
    }),
  },
})
