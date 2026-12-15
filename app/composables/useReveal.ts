export function useReveal() {
  const intro = import.meta.server || useNuxtApp().isHydrating
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--bp-md').trim()
    const desktop = matchMedia(`(min-width: ${breakpoint})`).matches
    const targets = document.querySelectorAll<HTMLElement>([
      '.home .container:not(.hero) > .columns-1',
      '.home .container > .more',
      desktop ? '.home .card-group > *' : '.home .card-group',
    ].join(','))

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('revealed')
        observer?.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -15% 0px' })

    targets.forEach((element) => {
      if (element.getBoundingClientRect().top < innerHeight) return
      element.classList.add('reveal')
      observer?.observe(element)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { intro }
}
