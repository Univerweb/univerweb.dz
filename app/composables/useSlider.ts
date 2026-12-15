export function useSlider() {
  const list = useTemplateRef<HTMLElement>('list')
  const active = ref(0)
  let frame = 0

  function update() {
    frame = 0
    if (!list.value) return
    const { left, width } = list.value.getBoundingClientRect()
    const center = left + width / 2
    let closest = Infinity

    Array.from(list.value.children).forEach((item, index) => {
      const rect = item.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - center)
      if (distance < closest) {
        closest = distance
        active.value = index
      }
    })
  }

  function onScroll() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  function goTo(index: number) {
    const item = list.value?.children[index]
    if (!list.value || !item) return
    const from = list.value.getBoundingClientRect()
    const to = item.getBoundingClientRect()
    list.value.scrollBy({ left: to.left + to.width / 2 - (from.left + from.width / 2) })
  }

  useEventListener(list, 'scroll', onScroll, { passive: true })
  useResizeObserver(list, update)
  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return { active, goTo }
}
