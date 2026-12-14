function slugOf(path: string) {
  return path.split('/').pop()
}

export function mergeProjects<T extends { path: string }, C extends { path: string }>(translated: T[], common: C[]) {
  const commonBySlug = new Map(common.map(item => [slugOf(item.path), item]))

  return translated.flatMap((item) => {
    const match = commonBySlug.get(slugOf(item.path))
    return match ? [{ translated: item, common: match }] : []
  })
}
