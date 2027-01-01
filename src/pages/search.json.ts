// The words of every page, for the search box. The browser fetches it when somebody first searches.
import { getCollection, getEntry } from 'astro:content'
import { getPages, stages, stageUrl } from '../lib/guide'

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
    } else if (code) code.push(line.replace(/\s*\/\/\?.*$/, '').trim())   // leave out the notes on lines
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
  const plan = (await getEntry('guide', 'practice'))!
  const pages = (await getPages()).map(({ url, number, data, body = '' }) => ({
    url, title: `${number}. ${data.title}`, sections: split([data.goal].filter(Boolean).join('\n') + '\n' + body),
  }))
  const stagePages = (await getCollection('stages')).map(({ id, body = '' }) => {
    const stage = parseInt(id.replace('stage-', ''))
    return { url: stageUrl(stage), title: `Stage ${stage}: ${stages[stage - 1]}`, sections: split(body) }
  })
  return new Response(JSON.stringify([{ url: '/', title: 'Start', sections: split(start.body ?? '') }, ...stagePages, { url: '/part-2/', title: plan.data.title, sections: split(plan.body ?? '') }, ...pages]))
}
