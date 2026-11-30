import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const ipxPrefix = /^\/_ipx\/([^/]+)/

export const ipxCacheDir = join(process.cwd(), 'node_modules/.cache/ipx')

export function ipxSource(route: string): string | undefined {
  const path = decodeURI(route)
  return ipxPrefix.test(path) ? path.replace(ipxPrefix, '') : undefined
}

export async function ipxCachePath(route: string): Promise<string | undefined> {
  const source = ipxSource(route)
  if (!source) return

  const file = await readFile(join(process.cwd(), 'public', source)).catch(() => undefined)
  if (!file) return

  return join(ipxCacheDir, createHash('sha256').update(decodeURI(route)).update(file).digest('hex'))
}

export function ipxContentType(route: string): string {
  const format = decodeURI(route).match(ipxPrefix)?.[1]?.match(/(?:^|&)f_(\w+)/)?.[1]
  return format === 'jpg' || format === 'jpeg' ? 'image/jpeg' : `image/${format || 'webp'}`
}
