// Colours the code when the site is built, with highlight.js. The colours are in styles/site.css.
import { common, createLowlight } from 'lowlight'

const lowlight = createLowlight(common)
lowlight.registerAlias({ xml: ['vue'] })

// Tidies each box of code before it is shown. Empty lines at the start go, and so does
// the indent that every line shares, so a piece of a method starts at the left edge.
// YAML and Makefiles keep their indent, because there it changes what the file means.
const keepIndent = new Set(['yaml', 'yml', 'makefile', 'make'])

export function tidyCode() {
  const visit = (node) => {
    if (node.type === 'code') {
      let lines = node.value.split('\n')
      while (lines.length && !lines[0].trim()) lines.shift()
      if (!keepIndent.has(node.lang)) {
        const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length)
        const shared = indents.length ? Math.min(...indents) : 0
        lines = lines.map((line) => line.slice(Math.min(shared, line.match(/^ */)[0].length)))
      }
      node.value = lines.join('\n')
    }
    node.children?.forEach(visit)
  }
  return visit
}

// A box names its file. When the box before it, in the same section, named the same file
// to open, the name is left out, because the reader still has that file open.
export function sameFile() {
  return (tree) => {
    let last
    const attribute = (node, name) => node.attributes?.find((a) => a.name === name)
    const visit = (node) => {
      if (node.type === 'heading') last = undefined
      if (node.type === 'mdxJsxFlowElement' && node.name === 'Box') {
        const path = attribute(node, 'create')?.value ?? attribute(node, 'open')?.value
        if (path && !attribute(node, 'create') && path === last) {
          node.attributes.push({ type: 'mdxJsxAttribute', name: 'sameFile', value: null })
        }
        last = path
        return
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  }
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
