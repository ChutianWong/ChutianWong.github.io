const filters = document.querySelector('.filters')
const options = Array.from(filters.querySelectorAll('button'))
const papers = Array.from(document.querySelectorAll('article[data-kind]'))
const years = Array.from(document.querySelectorAll('.year'))

function showPapers(kind) {
  for (const option of options) {
    option.setAttribute('aria-pressed', String(option.dataset.filter === kind))
  }
  let visible = 0
  for (const item of papers) {
    item.hidden = kind !== 'all' && item.dataset.kind !== kind
    if (!item.hidden) visible++
  }
  for (const year of years) {
    year.hidden = !year.querySelector('article:not([hidden])')
    document.querySelector(`.years [href="#${year.id}"]`).hidden = year.hidden
  }
  document.getElementById('results').textContent = visible + ' publications shown'
}
for (const option of options) {
  option.addEventListener('click', () => showPapers(option.dataset.filter))
}
filters.hidden = false

const navigation = Array.from(document.querySelectorAll('.bar nav a'))
const sections = navigation.map(a => document.querySelector(a.hash))
const masthead = document.querySelector('.masthead')
function currentSection() {
  const top = masthead.offsetHeight + 40
  let active = 0
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= top) active = i
  })
  if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    const anchored = navigation.findIndex(link => link.hash === location.hash)
    active = anchored >= 0 && sections[anchored].getBoundingClientRect().top >= top - 48
      ? anchored : navigation.length - 1
  }
  navigation.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
let queued = false
function scheduleUpdate() {
  if (queued) return
  queued = true
  requestAnimationFrame(() => { queued = false; currentSection() })
}
for (const event of ['scroll', 'resize', 'hashchange', 'pageshow']) {
  window.addEventListener(event, scheduleUpdate, { passive: true })
}
currentSection()

const dialog = document.querySelector('dialog')
if (dialog?.showModal) {
  for (const link of document.querySelectorAll('.figure')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return
      event.preventDefault()
      const image = link.querySelector('img')
      const target = dialog.querySelector('img')
      target.src = image.src
      target.alt = image.alt
      document.getElementById('caption').textContent = image.alt
      dialog.showModal()
    })
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
}
