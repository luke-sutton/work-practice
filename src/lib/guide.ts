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
export const referenceGroups = ['About this project', 'By technology', 'Problems and setup', 'Doing it well']

// The page at the start of each stage, which is not numbered.
export const stageUrl = (stage: number) => `/part-1/stage-${stage}/`

// Every page in reading order, with each stage's page before its first step.
export async function getSequence() {
  const seen = new Set<number>()
  const sequence: { part: Part; url: string; title: string }[] = []
  for (const page of await getPages()) {
    const stage = page.data.stage
    if (page.part === 'part-1' && stage && !seen.has(stage)) {
      seen.add(stage)
      sequence.push({ part: 'part-1', url: stageUrl(stage), title: `Stage ${stage}: ${stages[stage - 1]}` })
    }
    sequence.push({ part: page.part, url: page.url, title: `${page.number}. ${page.data.title}` })
  }
  return sequence
}

// The Back and Next links of a page. The first and last page of a part lead to the overview of a part.
export async function neighbours(url: string) {
  const sequence = await getSequence()
  const i = sequence.findIndex((item) => item.url === url)
  const here = sequence[i], last = sequence[i - 1], next = sequence[i + 1]
  return {
    back: last?.part === here.part ? last : { url: `/${here.part}/`, title: parts[here.part].name },
    next: next && (next.part === here.part ? next : { url: `/${next.part}/`, title: parts[next.part].name }),
  }
}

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

