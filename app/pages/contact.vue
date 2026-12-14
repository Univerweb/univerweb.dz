<script setup lang="ts">
const { locale, t } = useI18n()
const config = useRuntimeConfig()

const { data: contact } = await useAsyncData(
  () => `contact-${locale.value}`,
  () => queryCollection(`contact_${locale.value}`)
    .select('title', 'description', 'headline', 'lead', 'map')
    .first(),
  { watch: [locale] },
)

useSeo({
  page: 'contact',
  title: () => contact.value!.title,
  description: () => contact.value!.description,
})
</script>

<template>
  <main v-if="contact">
    <section class="container columns-1" aria-labelledby="intro-title">
      <h1 id="intro-title">
        {{ contact.headline }}
      </h1>
      <p class="lead">
        {{ contact.lead }}
      </p>
      <a :href="`mailto:${config.public.baseEmail}`" class="link outfit" dir="ltr">
        {{ config.public.baseEmail }}
      </a>
    </section>

    <ContactMap :consent="contact.map" />

    <section class="container request other" aria-labelledby="other-title">
      <SectionHeader id="other-title" :headline="t('headings.otherContact')" />
      <div class="columns-2">
        <div>
          <h3 class="label">
            {{ t('headings.manager') }}
          </h3>
          <a :href="`mailto:${config.public.managerEmail}`" class="link outfit" dir="ltr">
            {{ config.public.managerEmail }}
          </a>
        </div>
        <div>
          <h3 class="label">
            {{ t('headings.support') }}
          </h3>
          <a :href="`mailto:${config.public.supportEmail}`" class="link outfit" dir="ltr">
            {{ config.public.supportEmail }}
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
