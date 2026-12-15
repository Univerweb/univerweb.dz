import type { RouterConfig } from '@nuxt/schema'

export default {
  scrollBehaviorType: import.meta.client && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
} satisfies RouterConfig
