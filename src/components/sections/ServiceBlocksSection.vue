<script setup lang="ts">
import { computed } from 'vue'
import PriceRows from '@/components/blocks/PriceRows.vue'
import { PAGES, pagePath } from '@/config/pages'
import { SERVICE_BLOCKS } from '@/data/blocks'
import { useContent, useI18n } from '@/i18n'
import { parseTextLinks } from '@/utils/textLinks'
import type { BlockId } from '@/types/blocks'
import type { SectionHeading } from '@/types/content'

// Разделы страницы услуги: «заголовок + текст + цены» (детали, виды полировки, кузовные работы…)
const props = defineProps<{ ids: readonly BlockId[]; heading: SectionHeading }>()

const { locale } = useI18n()
const content = useContent()

const pageIds = PAGES.map((p) => p.id)

const blocks = computed(() =>
  props.ids.flatMap((id) => {
    const block = SERVICE_BLOCKS.find((b) => b.id === id)
    if (!block) return []
    const text = content.value.blocks.items[id]
    return [{ ...block, title: text.title, parts: parseTextLinks(text.text, pageIds) }]
  }),
)
</script>

<template>
  <section id="blocks" class="section">
    <span class="tape">{{ heading.tape }}</span>
    <h2>{{ heading.title }}</h2>
    <p class="lead">{{ heading.lead }}</p>

    <div class="blocks">
      <article
        v-for="b in blocks"
        :id="b.id"
        :key="b.id"
        class="block"
        :class="{ 'block--text': !b.prices?.length }"
      >
        <div class="block__body">
          <h3 class="block__title">{{ b.title }}</h3>
          <p class="block__text">
            <template v-for="(part, i) in b.parts" :key="i">
              <RouterLink
                v-if="part.page"
                class="block__link"
                :to="{ path: pagePath(part.page, locale), hash: part.hash ? `#${part.hash}` : '' }"
                >{{ part.text }}</RouterLink
              ><template v-else>{{ part.text }}</template>
            </template>
          </p>
        </div>
        <PriceRows v-if="b.prices?.length" class="block__prices" :items="b.prices" />
      </article>
    </div>
  </section>
</template>

<style scoped lang="scss">
.blocks {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.block {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius);
  // под липкой шапкой якорь не прячет заголовок
  scroll-margin-top: calc(var(--header-h) + var(--space-4));

  @include above(lg) {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: var(--space-8);
    align-items: start;
  }

  &__title {
    margin-bottom: var(--space-2);
    font-family: var(--font-display);
    font-size: 1.25rem;
    text-transform: var(--caps);
    overflow-wrap: break-word;
  }

  &__text {
    margin: 0;
    color: var(--color-text-muted);
  }

  &__link {
    color: var(--accent-ink);
    text-underline-offset: 2px;
  }

  &--text {
    @include above(lg) {
      grid-template-columns: minmax(0, 1fr);
    }

    .block__text {
      max-width: 75ch;
    }
  }
}
</style>
