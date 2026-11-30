import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const ipxPrefix = /^\/_ipx\/([^/]+)/

export const ipxCacheDir = join(process.cwd(), 'node_modules/.cache/ipx')

export async function ipxCachePath(route: string): Promise<string | undefined> {
  const path = decodeURI(route)
  if (!ipxPrefix.test(path)) return

  const source = await readFile(join(process.cwd(), 'public', path.replace(ipxPrefix, ''))).catch(() => undefined)
  if (!source) return

  return join(ipxCacheDir, createHash('sha256').update(path).update(source).digest('hex'))
}

export function ipxContentType(route: string): string {
  const format = decodeURI(route).match(ipxPrefix)?.[1]?.match(/(?:^|&)f_(\w+)/)?.[1]
  return format === 'jpg' || format === 'jpeg' ? 'image/jpeg' : `image/${format || 'webp'}`
}
