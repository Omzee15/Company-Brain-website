import './style.css'

// Copy-to-clipboard for every code block that opts in.
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((block) => {
  const btn = block.querySelector<HTMLButtonElement>('.copy-btn')
  const code = block.querySelector('code')
  if (!btn || !code) return
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(code.textContent ?? '')
    const original = btn.textContent
    btn.textContent = 'Copied'
    setTimeout(() => (btn.textContent = original), 1200)
  })
})

// Mobile nav toggle.
const navToggle = document.querySelector<HTMLButtonElement>('#nav-toggle')
const mobileNav = document.querySelector<HTMLElement>('#mobile-nav')
navToggle?.addEventListener('click', () => {
  mobileNav?.classList.toggle('hidden')
})

// Docs sidebar: highlight the section currently in view.
const sections = document.querySelectorAll<HTMLElement>('main [id]')
const links = document.querySelectorAll<HTMLAnchorElement>('.docs-link')
if (sections.length && links.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        links.forEach((link) => link.classList.remove('active'))
        const active = document.querySelector(`.docs-link[href="#${entry.target.id}"]`)
        active?.classList.add('active')
      })
    },
    { rootMargin: '-20% 0px -70% 0px' }
  )
  sections.forEach((s) => observer.observe(s))
}
