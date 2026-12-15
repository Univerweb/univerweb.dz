export function useItemList(items: MaybeRefOrGetter<{ path: string, title: string }[] | null | undefined>) {
  const { baseUrl } = useUrl()
  const { path } = useRoute()
  const id = `${baseUrl(path)}#itemlist`

  useSchemaOrg([
    defineWebPage({
      '@type': 'CollectionPage',
      'mainEntity': { '@id': id },
    }),
    defineItemList(computed(() => ({
      '@id': id,
      'itemListElement': (toValue(items) ?? []).map(item => ({
        name: item.title,
        url: baseUrl(item.path),
      })),
    }))),
  ])
}
