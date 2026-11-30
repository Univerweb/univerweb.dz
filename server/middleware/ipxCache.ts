import { readFile } from 'node:fs/promises'

export default defineEventHandler(async (event) => {
  if (!import.meta.prerender) return

  const path = await ipxCachePath(event.path)
  if (!path) return

  const cached = await readFile(path).catch(() => undefined)
  if (!cached) return

  setResponseHeader(event, 'content-type', ipxContentType(event.path))
  return cached
})
