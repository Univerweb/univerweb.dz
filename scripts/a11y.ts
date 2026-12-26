import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { extname, join, relative } from 'node:path'
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const root = join(process.cwd(), '.output/public')
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const schemes = ['light', 'dark'] as const
const concurrency = 4

const cardLinksNamedByTitle = {
  rule: 'label-content-name-mismatch',
  html: /^<a\b[^>]*\bclass="card"/,
}

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}

function contentType(pathname: string, file: string): string {
  if (pathname.startsWith('/_ipx/')) {
    const format = pathname.match(/f_(\w+)/)?.[1]
    return format === 'avif' ? 'image/avif' : format === 'jpg' ? 'image/jpeg' : 'image/webp'
  }
  return types[extname(file)] ?? 'application/octet-stream'
}

function resolveFile(pathname: string): string | undefined {
  for (const candidate of [pathname, join(pathname, 'index.html'), `${pathname}.html`]) {
    const file = join(root, candidate)
    if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) return file
  }
}

function listPages(dir = root): string[] {
  const pages: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue
    const path = join(dir, entry.name)
    if (existsSync(join(path, 'index.html'))) pages.push(`/${relative(root, path)}`)
    pages.push(...listPages(path))
  }
  return pages
}

const server = createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  const file = resolveFile(pathname)
  const served = file ?? join(root, '404.html')
  response.writeHead(file ? 200 : 404, { 'Content-Type': contentType(pathname, served) })
  createReadStream(served).pipe(response)
})
await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`

const pages = ['/', ...listPages().sort(), '/page-inexistante']
const browser = await chromium.launch({ channel: 'chrome' })

interface Finding {
  impact: string
  help: string
  pages: Set<string>
  target: string
}
const findings = new Map<string, Finding>()

for (const scheme of schemes) {
  const context = await browser.newContext({ colorScheme: scheme, reducedMotion: 'reduce' })
  const queue = [...pages]

  await Promise.all(Array.from({ length: concurrency }, async () => {
    const page = await context.newPage()
    for (let path = queue.shift(); path; path = queue.shift()) {
      await page.goto(base + path, { waitUntil: 'networkidle' })
      await page.waitForTimeout(300)
      await page.waitForFunction(scheme => document.documentElement.classList.contains(scheme), scheme)
      await page.evaluate(() => {
        const animations = document.getAnimations()
        animations.filter(animation => animation.playState === 'paused').forEach(animation => animation.finish())
        return Promise.allSettled(animations.map(animation => animation.finished))
      })
      const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
      for (const violation of violations) {
        const nodes = violation.nodes.filter(node => !(violation.id === cardLinksNamedByTitle.rule && cardLinksNamedByTitle.html.test(node.html)))
        if (!nodes.length) continue
        const finding = findings.get(violation.id) ?? {
          impact: violation.impact ?? 'unknown',
          help: violation.help,
          pages: new Set<string>(),
          target: nodes[0]?.target.join(' ') ?? '',
        }
        finding.pages.add(`${path} (${scheme})`)
        findings.set(violation.id, finding)
      }
    }
    await page.close()
  }))

  await context.close()
}

await browser.close()
server.close()

console.log(`${pages.length} pages × ${schemes.length} thèmes analysés (${tags.join(', ')}).`)

if (findings.size === 0) {
  console.log('✅ Aucun problème d’accessibilité détecté.')
}
else {
  for (const [id, finding] of findings) {
    console.log(`\n❌ ${id} (${finding.impact}) : ${finding.help}`)
    console.log(`   Exemple : ${finding.target}`)
    console.log(`   ${finding.pages.size} page(s) : ${[...finding.pages].slice(0, 8).join(', ')}${finding.pages.size > 8 ? '…' : ''}`)
  }
  process.exitCode = 1
}
