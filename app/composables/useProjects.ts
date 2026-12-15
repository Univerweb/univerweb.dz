export function useProjects(limit?: number) {
  const { locale } = useI18n()

  return useAsyncData(
    () => `projects-${locale.value}-${limit || 'all'}`,
    async () => {
      const [translated, common] = await Promise.all([
        queryCollection(`project_${locale.value}`)
          .order('stem', 'DESC')
          .select('path', 'title')
          .limit(limit || 0)
          .all(),
        queryCollection('project')
          .select('path', 'category', 'tags')
          .all(),
      ])

      return mergeProjects(translated, common)
    },
    { watch: [locale] },
  )
}
