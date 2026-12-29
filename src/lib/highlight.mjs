// Colours the code when the site is built, with highlight.js. The colours are in styles/site.css.
import { common, createLowlight } from 'lowlight'

const lowlight = createLowlight(common)
lowlight.registerAlias({ xml: ['vue'] })

// Astro loses one empty line at the start of a box of code. This adds one more, so that the right number is left.
export function keepFirstLine() {
  const visit = (node) => {
    if (node.type === 'code' && node.value.startsWith('\n')) node.value = `\n${node.value}`
    node.children?.forEach(visit)
  }
  return visit
}

export default function highlight() {
  const visit = (node) => {
    const code = node.tagName === 'pre' && node.children[0], text = code?.children?.[0]?.value
    const language = code?.properties?.className?.[0]?.replace('language-', '')
    if (!text) return node.children?.forEach(visit)
    if (language !== 'text' && lowlight.registered(language)) code.children = lowlight.highlight(language, text).children
  }
  return visit
}
