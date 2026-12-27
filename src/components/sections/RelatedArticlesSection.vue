<script setup lang="ts">
import { computed } from 'vue'
import ArticleCard from '@/components/blocks/ArticleCard.vue'
import { BLOG_UI } from '@/content/ru/articles'
import { ARTICLES } from '@/data/articles'
import { SERVICES } from '@/data/services'
import { useI18n } from '@/i18n'
import type { ArticleId } from '@/types/articles'
import type { ServicePageId } from '@/types/pages'

// «Статьи по теме»: на странице услуги — статьи о ней, в статье — связанные статьи. Блог только на русском
const props = defineProps<{ page?: ServicePageId; ids?: readonly ArticleId[] }>()

const { locale } = useI18n()

const articles = computed(() => {
  if (locale.value !== 'ru') return []
  if (props.ids) return ARTICLES.filter((a) => props.ids?.includes(a.id))
  const service = SERVICES.find((s) => s.page === props.page)
  return service ? ARTICLES.filter((a) => a.services.includes(service.id)).slice(0, 3) : []
})
</script>

<template>
  <section v-if="articles.length" class="section">
    <span class="tape">{{ BLOG_UI.articles.tape }}</span>
    <h2>{{ BLOG_UI.articles.title }}</h2>
    <ul class="articles">
      <li v-for="a in articles" :key="a.id" class="articles__item">
        <ArticleCard :article="a" />
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.articles {
  display: grid;
  gap: var(--space-4);
  margin: var(--space-6) 0 0;
  padding: 0;
  list-style: none;

  @include above(md) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include above(lg) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  // телефон: карточки в одну ленту со свайпом, край следующей виден справа
  @include below(md) {
    display: flex;
    gap: var(--space-3);
    margin-inline: calc(-1 * var(--gutter));
    padding-inline: var(--gutter);
    scroll-padding-inline: var(--gutter);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__item {
    display: flex;

    > * {
      flex: 1;
    }

    @include below(md) {
      flex: 0 0 85%;
      scroll-snap-align: start;

      &:only-child {
        flex-basis: 100%;
      }
    }
  }
}
</style>
