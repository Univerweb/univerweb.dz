export function useReveal() {
  let observer: IntersectionObserver | undefined
  let desktop: MediaQueryList | undefined

  const getReveals = () => document.getAnimations().filter((animation): animation is CSSAnimation =>
    animation instanceof CSSAnimation && animation.animationName.startsWith('reveal'))

  const finish = () => getReveals().forEach(animation => animation.finish())

  function reveal() {
    const paused = new Map<Element, Animation>()

    observer?.disconnect()
    observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        const animation = paused.get(target)
        if (animation?.playState === 'paused') animation.play()
        observer?.unobserve(target)
      })
    }, { rootMargin: '0px 0px -15% 0px' })

    getReveals()
      .map(animation => ({ animation, target: (animation.effect as KeyframeEffect).target as HTMLElement }))
      .filter(({ target }) => target.getBoundingClientRect().top >= innerHeight)
      .forEach(({ animation, target }) => {
        target.style.setProperty('--reveal-from', '0')
        animation.pause()
        animation.currentTime = 0
        paused.set(target, animation)
        observer?.observe(target)
        target.addEventListener('focusin', () => {
          if (animation.playState === 'paused') animation.finish()
        }, { once: true })
      })
  }

  onMounted(() => {
    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--bp-md').trim()
    desktop = matchMedia(`(min-width: ${breakpoint})`)
    desktop.addEventListener('change', finish)
    addEventListener('beforeprint', finish)
    reveal()
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    desktop?.removeEventListener('change', finish)
    removeEventListener('beforeprint', finish)
  })

  return { reveal }
}
