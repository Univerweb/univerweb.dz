<script setup lang="ts">
const head = useLocaleHead()
const { y } = useWindowScroll()
const { t, locale, finalizePendingLocaleChange } = useI18n()
const { baseUrl } = useUrl()
const img = useImage()
const config = useRuntimeConfig()

const { reveal } = useReveal()

const { data: contact } = useContact()

const founderImage = img(founder.image, { format: 'jpg', width: 864, height: 1152 })

prerenderRoutes(founderImage)

useSchemaOrg([
  defineOrganization(computed(() => ({
    name: t('site.name'),
    url: baseUrl('/'),
    logo: baseUrl('/favicon.svg'),
    image: baseUrl(`/images/univerweb${locale.value === 'ar' ? '-ar' : ''}.png`),
    email: config.public.baseEmail,
    telephone: config.public.baseMobile,
    sameAs: contact.value?.platforms?.map(p => p.url) ?? [],
    address: contact.value?.address
      ? {
          streetAddress: contact.value.address.streetAddress,
          postalCode: contact.value.address.postalCode.replace(/\s/g, ''),
          addressLocality: contact.value.address.addressLocality,
          addressRegion: contact.value.address.addressRegion,
          addressCountry: 'DZ',
        }
      : undefined,
    founder: {
      '@type': 'Person' as const,
      '@id': baseUrl('/#founder'),
      'name': founder.name,
      'alternateName': founder.alternateName,
      'jobTitle': t('site.founderJobTitle'),
      'image': baseUrl(founderImage),
      'sameAs': founder.sameAs,
    },
  }))),
])

const fonts = computed(() => locale.value === 'ar' ? ['AlexandriaArabic', 'AlexandriaLatin'] : ['Outfit'])

useHead({
  htmlAttrs: {
    lang: () => head.value.htmlAttrs!.lang,
    dir: () => head.value.htmlAttrs!.dir as 'ltr' | 'rtl',
    class: { scrolled: () => y.value > 0 },
  },
  link: () => fonts.value.map(font => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    crossorigin: 'anonymous',
    href: `/fonts/${font}.woff2`,
  })),
})

const onBeforeEnter = async () => {
  await finalizePendingLocaleChange()
}
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="repeating-linear-gradient(to right, var(--accent-color) 0%, var(--text-color-heading) 50%, var(--accent-color) 100%)" />
  <NuxtLayout>
    <AppHeader />
    <NuxtPage id="main" :transition="{ name: 'page', mode: 'out-in', onBeforeEnter, onAfterEnter: reveal }" />
    <LazyAppFooter />
  </NuxtLayout>
</template>
