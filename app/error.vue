<script setup lang="ts">
const props = defineProps<{
  error: { status: number }
}>()

const head = useLocaleHead()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const status = computed(() => props.error.status === 404 ? 404 : 500)

const { data: errorPage } = await useAsyncData(
  () => `error-${status.value}-${locale.value}`,
  () => queryCollection(`error_${status.value}_${locale.value}`)
    .select('title', 'description', 'headline', 'lead', 'cta')
    .first(),
  { watch: [locale] },
)

useHead({
  htmlAttrs: {
    lang: () => head.value.htmlAttrs!.lang,
    dir: () => head.value.htmlAttrs!.dir as 'ltr' | 'rtl',
  },
})

useSeoMeta({
  title: () => `${errorPage.value?.title} | ${t('site.name')}`,
  description: () => errorPage.value?.description,
  robots: { noindex: true },
})

const handleError = () => clearError({ redirect: localePath('/') })
</script>

<template>
  <NuxtLayout>
    <AppHeader :skip-links="['main']" />
    <main v-if="errorPage" id="main" class="error">
      <PageHero :headline="errorPage.headline" :lead="errorPage.lead" full>
        <button type="button" class="btn" @click="handleError">
          {{ errorPage.cta }}
          <IconNext />
        </button>
      </PageHero>
    </main>
  </NuxtLayout>
</template>
