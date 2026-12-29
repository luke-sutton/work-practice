// The words of every page, for the search box. The browser fetches it when somebody first searches.
import { getEntry } from 'astro:content'
import { getPages } from '../lib/guide'

// Leaves only the words that a reader sees.
const plain = (text: string) => text
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<\/?[A-Za-z][^>]*>/g, ' ').replace(/[`*]/g, '').replace(/^[-|\d. ]+|\|/g, ' ').replace(/\s+/g, ' ').trim()

const slug = (heading: string) => heading.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replaceAll(' ', '-')

function split(text: string) {
  const sections = [{ id: '', heading: '', blocks: [] as string[] }]
  let code: string[] | null = null
  for (const line of text.split('\n')) {
    if (line.startsWith('```')) {
      if (code) sections.at(-1)!.blocks.push(code.join(' '))
      code = code ? null : []
    } else if (code) code.push(line.trim())
    else if (line.startsWith('### ')) sections.push({ id: slug(line.slice(4)), heading: plain(line.slice(4)), blocks: [] })
    else {
      const file = line.match(/^<Box [^>]*?\b(?:create|open|file)="([^"]+)"/)?.[1] ?? line.match(/^<(?:Principle|Pattern) name="([^"]+)"/)?.[1]
      const words = file ?? plain(line)
      if (words) sections.at(-1)!.blocks.push(words)
    }
  }
  return sections
}

export async function GET() {
  const start = (await getEntry('guide', 'start'))!
  const pages = (await getPages()).map(({ url, number, data, body = '' }) => ({
    url, title: `${number}. ${data.title}`, sections: split([data.intro, data.goal, data.why].filter(Boolean).join('\n') + '\n' + body),
  }))
  return new Response(JSON.stringify([{ url: '/', title: 'Start', sections: split(start.body ?? '') }, ...pages]))
}
