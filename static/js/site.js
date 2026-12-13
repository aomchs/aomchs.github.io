// Four small helpers. The site works without any of them.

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

// 4. Photo viewer: tapping a gallery photo opens it full screen. Swipe, or use the buttons or
// arrow keys, to see the others. Without JavaScript the links just open the picture.
const photos = [...document.querySelectorAll('.gallery a')]
if (photos.length && window.HTMLDialogElement) {
  const captions = photos.map(a => a.closest('figure').querySelector('figcaption').textContent)
  const viewer = document.createElement('dialog')
  viewer.className = 'viewer'
  viewer.setAttribute('aria-label', 'Photo viewer')
  viewer.innerHTML = `
    <button type="button" class="viewer-close">Close ✕</button>
    <div class="viewer-strip" tabindex="-1"></div>
    <p class="viewer-caption" aria-live="polite"></p>
    <div class="viewer-buttons">
      <button type="button" data-step="-1">← Previous</button>
      <button type="button" data-step="1">Next →</button>
    </div>`
  document.body.append(viewer)

  const strip = viewer.querySelector('.viewer-strip')
  const caption = viewer.querySelector('.viewer-caption')
  const slides = captions.map(text => {
    const slide = document.createElement('div')
    const img = document.createElement('img')
    img.alt = text
    slide.append(img)
    strip.append(slide)
    return img
  })
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0

  const show = index => {
    current = index
    caption.textContent = `${captions[index]} (${index + 1} of ${photos.length})`
    // Load this photo and its neighbors only.
    for (const i of [index, index + 1, index - 1]) {
      if (slides[i] && !slides[i].src) slides[i].src = photos[i].href
    }
  }
  const go = (index, smooth) => {
    const next = (index + photos.length) % photos.length
    const glide = smooth && !calm.matches && Math.abs(next - current) === 1
    show(next)
    strip.scrollTo({ left: next * strip.clientWidth, behavior: glide ? 'smooth' : 'instant' })
  }

  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    viewer.showModal()
    go(i, false)
  }))
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close())
  viewer.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => go(current + Number(button.dataset.step), true)))
  viewer.addEventListener('keydown', event => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    go(current + step, true)
  })

  // After a swipe settles, update the caption to match the photo on screen.
  let settle
  strip.addEventListener('scroll', () => {
    clearTimeout(settle)
    settle = setTimeout(() => {
      if (!viewer.open) return
      const index = Math.round(strip.scrollLeft / strip.clientWidth)
      if (index !== current) show(index)
    }, 120)
  })
  // Stay on the same photo when a phone is turned sideways.
  addEventListener('resize', () => viewer.open && go(current, false))
}
