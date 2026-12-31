// Colours the code when the site is built, with highlight.js. The colours are in styles/site.css.
import { common, createLowlight } from 'lowlight'

const lowlight = createLowlight(common)
lowlight.registerAlias({ xml: ['vue'] })

// Tidies each box of code before it is shown. Empty lines at the start go, and so does
// the indent that every line shares, so a piece of a method starts at the left edge.
// YAML and Makefiles keep their indent, because there it changes what the file means.
const keepIndent = new Set(['yaml', 'yml', 'makefile', 'make'])

// A line can end with `//? an explanation`. The explanation is taken out of the code, and
// shown when the reader hovers over or taps the line. A line with the same text elsewhere on
// the page, such as in a folded copy of the whole file, gets the same explanation.
const noteMark = /\s*\/\/\?\s?(.*)$/

export function tidyCode() {
  return (tree) => {
    const codes = [], known = new Map()
    const collect = (node) => {
      if (node.type === 'code') codes.push(node)
      node.children?.forEach(collect)
    }
    collect(tree)
    for (const node of codes) {
      let lines = node.value.split('\n')
      while (lines.length && !lines[0].trim()) lines.shift()
      const notes = lines.map((line) => line.match(noteMark)?.[1] ?? '')
      lines = lines.map((line, i) => (notes[i] ? line.replace(noteMark, '') : line))
      if (!keepIndent.has(node.lang)) {
        const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length)
        const shared = indents.length ? Math.min(...indents) : 0
        lines = lines.map((line) => line.slice(Math.min(shared, line.match(/^ */)[0].length)))
      }
      lines.forEach((line, i) => { if (notes[i]) known.set(line.trim(), notes[i]) })
      node.value = lines.join('\n')
      node.notes = notes
    }
    for (const node of codes) {
      const notes = node.value.split('\n').map((line, i) => node.notes[i] || known.get(line.trim()) || '')
      delete node.notes
      if (notes.some(Boolean)) node.data = { ...node.data, hProperties: { ...node.data?.hProperties, dataNotes: JSON.stringify(notes) } }
    }
  }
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

// Splits the coloured code into lines. A token that runs over several lines, such as a long
// comment, is cut at each line break and wrapped again on each line.
function splitLines(nodes) {
  const lines = [[]]
  const walk = (node, wrap) => {
    if (node.type === 'text') {
      node.value.split('\n').forEach((part, i) => {
        if (i) lines.push([])
        if (part) lines.at(-1).push(wrap({ type: 'text', value: part }))
      })
    } else {
      node.children.forEach((child) => walk(child, (inner) => wrap({ ...node, children: [inner] })))
    }
  }
  nodes.forEach((node) => walk(node, (inner) => inner))
  return lines
}

export default function highlight() {
  const visit = (node) => {
    const code = node.tagName === 'pre' && node.children[0], text = code?.children?.[0]?.value
    const language = code?.properties?.className?.[0]?.replace('language-', '')
    if (!text) return node.children?.forEach(visit)
    if (language !== 'text' && lowlight.registered(language)) code.children = lowlight.highlight(language, text).children
    const notes = code.properties.dataNotes && JSON.parse(code.properties.dataNotes)
    if (!notes) return
    delete code.properties.dataNotes
    code.children = splitLines(code.children).flatMap((children, i) => [
      ...(i ? [{ type: 'text', value: '\n' }] : []),
      notes[i]
        ? { type: 'element', tagName: 'span', properties: { className: ['ln'], dataNote: notes[i] }, children }
        : { type: 'element', tagName: 'span', properties: {}, children },
    ])
  }
  return visit
}
