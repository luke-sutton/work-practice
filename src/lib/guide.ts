// Puts the pages in order, and works out what they have in common.
import { getCollection, type CollectionEntry } from 'astro:content'

export type Page = CollectionEntry<'guide'> & { number: number; part: Part; url: string }
type Part = 'part-1' | 'part-2' | 'reference'

export const parts = {
  'part-1': { name: 'Part 1: Build', colour: 'build' },
  'part-2': { name: 'Part 2: Practise', colour: 'practise' },
  reference: { name: 'Reference', colour: 'lookup' },
} as const

export const stages = [
  'Set up', 'Staff can see tickets', 'Find a ticket', 'Know who is using the app',
  'Work on a ticket', 'Give customers an API', 'Build the customer app', 'Get it ready for real use',
]
export const referenceGroups = ['Every day', 'By technology', 'Problems and setup', 'Doing it well']

// A page called part-1/19-filter-tickets-in-the-procedure.mdx is step 19 of Part 1.
export async function getPages(): Promise<Page[]> {
  const entries = await getCollection('guide', (entry) => entry.id.includes('/'))
  return entries
    .map((entry) => {
      const [part, name] = entry.id.split('/')
      return Object.assign(entry, { part: part as Part, number: parseInt(name), url: `/${entry.id}/` })
    })
    .sort((a, b) => a.number - b.number)
}

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// `code` and **bold** in a short piece of text, such as a note on a box.
export const inline = (text = '') =>
  escape(text).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

// The files that a step creates or changes, from the boxes in its text.
export function filesIn(text: string) {
  const files = new Map<string, 'New' | 'Changed'>()
  for (const [, change, path] of text.matchAll(/^<Box [^>]*?\b(create|open)="([^"]+)"/gm)) {
    if (!files.has(path)) files.set(path, change === 'create' ? 'New' : 'Changed')
  }
  return [...files].sort(([, a], [, b]) => (a === b ? 0 : a === 'New' ? -1 : 1))
}
