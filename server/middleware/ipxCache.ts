import { readFile } from 'node:fs/promises'
import { defineHandler } from 'nuxt/server'
import { ipxCachePath, ipxContentType } from '../utils/ipxCache'

export default defineHandler(async (event) => {
  if (!import.meta.prerender) return

  const path = await ipxCachePath(event.url.pathname)
  if (!path) return

  const cached = await readFile(path).catch(() => undefined)
  if (!cached) return

  event.res.headers.set('content-type', ipxContentType(event.url.pathname))
  return cached
})
