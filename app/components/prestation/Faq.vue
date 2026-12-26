<script setup lang="ts">
import type { Collections } from '@nuxt/content'

defineProps<{
  faq: Collections['service_fr' | 'service_en' | 'service_ar']['faq']
}>()

const activeIndex = ref<number | null>(null)

function toggle(index: number) {
  activeIndex.value = activeIndex.value === index ? null : index
}

function setHeight(el: Element, height: string, overflow?: string) {
  const { style } = el as HTMLElement
  style.height = height
  if (overflow) {
    style.overflow = overflow
  }
}

const beforeEnter = (el: Element) => setHeight(el, '0', 'hidden')
const enter = (el: Element) => setHeight(el, `${el.scrollHeight}px`)
const afterEnter = (el: Element) => setHeight(el, 'auto', 'visible')
const beforeLeave = (el: Element) => setHeight(el, `${el.scrollHeight}px`)
const leave = (el: Element) => nextTick(() => setHeight(el, '0', 'hidden'))
</script>

<template>
  <section class="container faq" aria-labelledby="faq">
    <SectionHeader id="faq" :headline="faq.title" />
    <div v-for="(item, index) in faq.questions" :key="index" class="question">
      <h3>
        <button :id="`faq-header-${index + 1}`" type="button" :aria-expanded="activeIndex === index" :aria-controls="`faq-panel-${index + 1}`" @click="toggle(index)">
          <span>
            {{ item.question }}
          </span>
          <span class="icon" aria-hidden="true">
            <span :class="{ expanded: activeIndex === index }" />
            <span />
          </span>
        </button>
      </h3>
      <Transition @before-enter="beforeEnter" @enter="enter" @after-enter="afterEnter" @before-leave="beforeLeave" @leave="leave">
        <div
          v-show="activeIndex === index"
          :id="`faq-panel-${index + 1}`"
          role="region"
          :aria-labelledby="`faq-header-${index + 1}`"
          :aria-hidden="activeIndex !== index"
          class="columns-1"
        >
          <p>
            {{ item.answer }}
          </p>
        </div>
      </Transition>
    </div>
  </section>
</template>
