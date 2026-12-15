const header = document.querySelector('header')
const toggle = header.querySelector('.toggle')
const links = [...header.querySelectorAll('nav a')]
const sections = links.map(link => document.querySelector(link.hash))

function menu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  header.classList.toggle('open', open)
}
toggle.onclick = () => menu(!header.classList.contains('open'))
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) menu(false)
})
document.addEventListener('focusin', e => {
  if (!header.contains(e.target)) menu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
function currentSection() {
  header.classList.toggle('scrolled', scrollY > 8)
  const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
  const active = bottom ? links.length-1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight+60)
  links.forEach((link,i) => {
    if (i === active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
const filters = document.querySelectorAll('.filters button')
function selectGroup(index) {
  filters.forEach((button,i) => button.setAttribute('aria-pressed',String(i===index)))
  document.querySelectorAll('[data-group]').forEach(card => {
    card.hidden = Number(card.dataset.group) !== index
  })
}
filters.forEach((button,i) => button.onclick = () => selectGroup(i))
selectGroup(0)
currentSection()
addEventListener('scroll',currentSection,{passive:true})
addEventListener('resize',currentSection)

const viewer = document.querySelector('dialog')
document.querySelectorAll('.mosaic button').forEach(button => {
  button.onclick = () => {
    const photo = button.querySelector('img')
    const preview = viewer.querySelector('img')
    preview.src = photo.src
    preview.alt = viewer.querySelector('p').textContent = photo.alt
    viewer.showModal()
  }
})
viewer.onclick = e => {
  if (e.target === viewer || e.target.closest('button')) viewer.close()
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('reveal')
    observer.unobserve(entry.target)
  }
})
document.querySelectorAll('main section:not(.hero)').forEach(section => observer.observe(section))

