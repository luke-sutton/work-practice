// What the pages do in the browser: the contents on a phone, copy buttons, notes on lines of code, steps marked as done, and search.
const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]

// The browser remembers which steps are done, and the last page that was open.
const load = (key, other) => { try { return JSON.parse(localStorage.getItem(key)) ?? other } catch { return other } }
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private window */ } }

const toc = $('#toc'), menu = $('#menu'), aside = $('#aside'), content = $('#content')

// ---------- progress

let done = load('steps-done', [])
if (document.body.dataset.page) save('last-page', { url: document.body.dataset.page, title: document.body.dataset.title })

function showProgress() {
  for (const element of all('[data-step]')) {
    const step = Number(element.dataset.step), ok = done.includes(step)
    element.classList.toggle('ok', ok)
    if (element.matches('.done')) {
      element.textContent = ok ? `Step ${step} is done. Undo` : `Mark step ${step} as done`
      element.setAttribute('aria-pressed', ok)
    }
  }
  for (const text of all('.count')) {
    const steps = Number(text.dataset.steps), count = done.filter((step) => step <= steps).length
    text.textContent = count ? `${count} of ${steps} steps done` : `${steps} steps`
    for (const bar of all('.meter i')) bar.style.width = `${(100 * count) / steps}%`
  }
  for (const button of all('.reset:not(.reset-tasks)')) {
    const from = Number(button.dataset.from), to = Number(button.dataset.to)
    button.disabled = !done.some((step) => step >= from && step <= to)
  }
  const last = load('last-page', null)
  if (last) for (const link of all('.resume')) {
    link.href = last.url
    link.textContent = `Carry on: ${last.title}`
  }
}

// Marking a step also marks every step before it. Undo clears only the one step.
function mark(step) {
  const upTo = Array.from({ length: step }, (_, i) => i + 1)
  done = done.includes(step) ? done.filter((other) => other !== step) : [...new Set([...done, ...upTo])]
  save('steps-done', done)
  showProgress()
}

// Resetting clears every step from `data-from` to `data-to`. Resetting all of Part 1 also forgets the last page.
function reset(button) {
  const from = Number(button.dataset.from), to = Number(button.dataset.to), everything = button.hasAttribute('data-all')
  if (!confirm(everything ? 'Mark every step in Part 1 as not started?' : `Mark steps ${from} to ${to} as not started?`)) return
  done = done.filter((step) => step < from || step > to)
  save('steps-done', done)
  if (everything) { try { localStorage.removeItem('last-page') } catch { /* private window */ } }
  showProgress()
}

// ---------- practice: the tasks in Part 2 that are done

let tasksDone = load('tasks-done', [])

function showTasks() {
  for (const element of all('[data-task]')) {
    const ok = tasksDone.includes(element.dataset.task)
    element.classList.toggle('ok', ok)
    element.setAttribute('aria-pressed', ok)
    if (element.matches('.task-done')) element.textContent = ok ? 'Done. Undo' : 'Mark as done'
  }
  const ids = [...new Set(all('.tick').map((tick) => tick.dataset.task))]
  for (const text of all('.task-count')) text.textContent = `${ids.filter((id) => tasksDone.includes(id)).length} of ${ids.length} done`
  for (const button of all('.reset-tasks')) button.disabled = tasksDone.length === 0
}

function toggleTask(id) {
  tasksDone = tasksDone.includes(id) ? tasksDone.filter((other) => other !== id) : [...tasksDone, id]
  save('tasks-done', tasksDone)
  showTasks()
}

function resetTasks() {
  if (!confirm('Mark every task as not done?')) return
  tasksDone = []
  save('tasks-done', tasksDone)
  showTasks()
}

// ---------- "On this page"

const headings = $('#start') ? [] : all('h3[id]', content).filter((heading) => !heading.closest('details'))
if (headings.length > 1) {
  const title = document.createElement('p')
  title.textContent = 'On this page'
  aside.append(title, ...headings.map((heading) => {
    const link = document.createElement('a')
    link.href = `#${heading.id}`
    link.textContent = heading.textContent
    return link
  }))
  aside.hidden = false
}

function markHeading() {
  const now = headings.findLast((heading) => heading.getBoundingClientRect().top < 140)
  for (const link of all('a', aside)) link.classList.toggle('on', link.hash === `#${now?.id}`)
}

// ---------- links to something inside a folded part

function openFolded() {
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (!target) return
  for (let box = target.closest('details'); box; box = box.parentElement.closest('details')) box.open = true
  target.scrollIntoView()
}

// ---------- copy buttons

async function copy(button) {
  const code = $('pre code', button.closest('.code'))
  try {
    await navigator.clipboard.writeText(code.textContent.replace(/\n$/, ''))
    button.textContent = 'Copied'
  } catch {
    getSelection().selectAllChildren(code)
    button.textContent = 'Selected'
  }
  setTimeout(() => { button.textContent = 'Copy' }, 1600)
}

// ---------- notes on lines of code: hover over a line, or tap it, to see what it does

const note = document.createElement('div')
note.className = 'line-note'
note.setAttribute('role', 'tooltip')
note.hidden = true
document.body.append(note)
let pinned = null

function showNote(line) {
  for (const other of all('.ln.on')) other.classList.remove('on')
  line.classList.add('on')
  // A note can have short paragraphs, split by ¶ in the page's source.
  note.replaceChildren(...line.dataset.note.split(/\s*¶\s*/).map((text) => {
    const paragraph = document.createElement('p')
    paragraph.textContent = text
    return paragraph
  }))
  note.style.maxHeight = note.style.pointerEvents = ''
  note.hidden = false
  const box = line.closest('pre').getBoundingClientRect(), row = line.getBoundingClientRect()
  const width = Math.min(Math.max(box.width, 280) - 16, innerWidth - 16, 560)
  note.style.width = `${width}px`
  note.style.left = `${Math.max(8, Math.min(box.left + 8, innerWidth - width - 8))}px`
  // Below the line if it fits, else above it, else on the side with more room, scrolling inside.
  const room = { below: innerHeight - row.bottom - 14, above: row.top - 14 }, height = note.offsetHeight
  const side = height <= room.below || (height > room.above && room.below >= room.above) ? 'below' : 'above'
  // A note too tall for the screen scrolls, so it must take the touch or the mouse wheel.
  if (height > room[side]) Object.assign(note.style, { maxHeight: `${room[side]}px`, pointerEvents: 'auto' })
  note.style.top = `${side === 'below' ? row.bottom + 6 : row.top - Math.min(height, room[side]) - 6}px`
}

function hideNote() {
  pinned = null
  note.hidden = true
  for (const line of all('.ln.on')) line.classList.remove('on')
}

document.addEventListener('mouseover', (event) => {
  const line = event.target.closest?.('.ln')
  if (line) showNote(line)
  else if (!pinned) hideNote()
})
document.addEventListener('scroll', (event) => { if (!note.hidden && event.target !== note) hideNote() }, { passive: true, capture: true })

// ---------- search

const find = $('#find'), results = $('#results')
let index, timer

async function search() {
  const words = find.value.trim(), text = words.toLowerCase()
  content.hidden = text.length >= 2
  results.hidden = text.length < 2
  if (results.hidden) { aside.hidden = headings.length < 2; return }

  index ??= fetch('/search.json').then((response) => response.json())
  const hits = []
  for (const { url, title, sections } of await index) {
    for (const { id, heading, blocks } of sections) {
      const inHeading = (heading || title).toLowerCase().includes(text)
      const block = inHeading ? heading || title : blocks.find((block) => block.toLowerCase().includes(text))
      if (block) hits.push({ url: id ? `${url}#${id}` : url, title: heading ? `${title} › ${heading}` : title, inHeading, block })
    }
  }
  hits.sort((a, b) => b.inHeading - a.inHeading)

  const title = document.createElement('h2')
  title.textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'place mentions' : 'places mention'} “${words}”` : `Nothing mentions “${words}”`
  results.replaceChildren(title, ...hits.slice(0, 60).map((hit) => {
    const link = document.createElement('a'), small = document.createElement('small')
    const at = hit.block.toLowerCase().indexOf(text)
    link.href = hit.url
    link.textContent = hit.title
    small.textContent = (at > 50 ? '…' : '') + hit.block.slice(Math.max(0, at - 50), at + 110)
    link.append(small)
    return link
  }))
  aside.hidden = true
  scrollTo(0, 0)
}

function closeSearch() {
  find.value = ''
  search()
}

// ---------- the contents, which slide in on a phone

function closeMenu() {
  toc.classList.remove('open')
  menu.setAttribute('aria-expanded', 'false')
}

// ---------- listen

find.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 200) })
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', toc.classList.toggle('open')))
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeMenu(); hideNote(); if (!results.hidden) closeSearch() } })
document.addEventListener('scroll', markHeading, { passive: true })
document.addEventListener('click', (event) => {
  const { target } = event, link = target.closest('a')
  if (target.closest('.cp')) copy(target.closest('.cp'))
  const line = target.closest('.ln')
  if (line && line !== pinned) { showNote(line); pinned = line } else hideNote()
  if (target.closest('.done')) mark(Number(target.closest('.done').dataset.step))
  if (target.closest('[data-task]')) toggleTask(target.closest('[data-task]').dataset.task)
  if (target.closest('.reset-tasks')) resetTasks()
  else if (target.closest('.reset')) reset(target.closest('.reset'))
  if (!target.closest('#toc, #menu') || link) closeMenu()
  // A result on the page that is already open does not load a new page, so show the page again first.
  if (link && !results.hidden && link.pathname === location.pathname) { closeSearch(); setTimeout(openFolded) }
})
addEventListener('hashchange', openFolded)

const here = $('[aria-current]', toc)
if (here) toc.scrollTop = Math.max(0, here.offsetTop - toc.clientHeight / 2)
showProgress()
showTasks()
openFolded()
markHeading()
