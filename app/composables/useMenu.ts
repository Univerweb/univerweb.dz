export function useMenu() {
  const route = useRoute()
  const menuOpen = ref(false)

  function closeMenu() {
    menuOpen.value = false
    document.documentElement.classList.remove('menu-open')
  }

  function toggleMenu() {
    menuOpen.value = !menuOpen.value
    document.documentElement.classList.toggle('menu-open', menuOpen.value)
    document.documentElement.classList.toggle('menu-closing', !menuOpen.value)

    if (menuOpen.value) {
      document.querySelector<HTMLElement>('#main-navigation a')?.focus()
    }

    setTimeout(() => {
      document.documentElement.classList.remove('menu-closing')
    }, cssDuration('--duration-slow'))
  }

  let desktop: MediaQueryList | undefined

  function closeMenuOnDesktop(event: MediaQueryListEvent) {
    if (event.matches) {
      closeMenu()
    }
  }

  function handleEscapeKey(event: KeyboardEvent) {
    if (menuOpen.value && event.key === 'Escape') {
      closeMenu()
      document.querySelector<HTMLElement>('.toggle-menu')?.focus()
    }
  }

  watch(() => route.fullPath, closeMenu)

  watch(menuOpen, (open) => {
    document.querySelectorAll<HTMLElement>('#main, #footer').forEach((element) => {
      element.inert = open
    })
  })

  onMounted(() => {
    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--bp-md').trim()
    desktop = window.matchMedia(`(min-width: ${breakpoint})`)
    desktop.addEventListener('change', closeMenuOnDesktop)
    window.addEventListener('keydown', handleEscapeKey)
  })

  onUnmounted(() => {
    desktop?.removeEventListener('change', closeMenuOnDesktop)
    window.removeEventListener('keydown', handleEscapeKey)
  })

  return {
    menuOpen,
    closeMenu,
    toggleMenu,
  }
}
