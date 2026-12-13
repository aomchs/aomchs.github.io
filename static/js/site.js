// Three small helpers. The site works without any of them.

// 1. Text size: three buttons in the header, remembered for the next visit.
// (The saved size is applied in <head>, before the page is drawn.)
const sizeButtons = document.querySelectorAll('[data-text-size]')
const showSize = () => {
  const now = document.documentElement.dataset.text || 'normal'
  sizeButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.textSize === now))
}
sizeButtons.forEach(button => button.addEventListener('click', () => {
  document.documentElement.dataset.text = button.dataset.textSize
  try { localStorage.setItem('text-size', button.dataset.textSize) } catch { /* private window */ }
  showSize()
}))
showSize()

// 2. Phone menu.
const menu = document.querySelector('.menu-button')
menu?.addEventListener('click', () =>
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'))

// 3. Hide events whose last day has passed since the site was last published.
const d = new Date()
const today = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()
document.querySelectorAll('[data-upcoming]').forEach(list => {
  const events = [...list.querySelectorAll('[data-last-day]')]
  events.forEach(e => { e.hidden = Number(e.dataset.lastDay) < today })
  list.querySelector('[data-no-events]').hidden = events.some(e => !e.hidden)
})
