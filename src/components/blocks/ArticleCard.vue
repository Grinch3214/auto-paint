<script setup lang="ts">
import { computed } from 'vue'
import { pagePath } from '@/config/pages'
import { ARTICLE_CARD_SIZES } from '@/constants/images'
import { ARTICLE_TEASERS, BLOG_UI } from '@/content/ru/articles'
import { WORKS } from '@/data/works'
import { useContent } from '@/i18n'
import { imageSources } from '@/utils/image'
import type { Article } from '@/types/articles'

// compact — на телефоне строка «фото слева, заголовок справа»: список блога не растягивается в полотно
const props = defineProps<{ article: Article; compact?: boolean }>()

const content = useContent()

const teaser = computed(() => ARTICLE_TEASERS[props.article.id])
const photo = computed(() => {
  const work = WORKS.find((w) => w.id === props.article.work)
  return (
    work && {
      ...imageSources(work.folder, work.image),
      alt: content.value.works.items[work.id].alt,
    }
  )
})
</script>

<template>
  <article class="card" :class="{ 'card--compact': compact }">
    <img
      v-if="photo"
      class="card__img"
      :src="photo.src"
      :srcset="photo.srcset"
      :sizes="ARTICLE_CARD_SIZES"
      :alt="photo.alt"
      width="800"
      height="600"
      loading="lazy"
    />
    <div class="card__body">
      <h3 class="card__title">
        <!-- ссылка растянута на всю карточку через ::after -->
        <RouterLink class="card__link" :to="pagePath(article.id, 'ru')">{{
          teaser.title
        }}</RouterLink>
      </h3>
      <p class="card__text">{{ teaser.excerpt }}</p>
      <span class="card__more" aria-hidden="true">{{ BLOG_UI.readMore }}</span>
    </div>
  </article>
</template>

<style scoped lang="scss">
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-accent);
  border-radius: var(--radius);

  @include motion {
    transition:
      transform 0.25s,
      border-color 0.25s;
  }

  &:hover {
    border-color: var(--color-accent);

    @include motion {
      transform: translateY(-3px);
    }
  }

  &__img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  &__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-6);
  }

  &__title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.1rem;
    text-transform: var(--caps);
  }

  &__link {
    text-decoration: none;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }
  }

  &__text {
    margin: 0;
    color: var(--color-text-muted);
  }

  &__more {
    margin-top: auto;
    padding-top: var(--space-2);
    font-weight: 700;
    color: var(--accent-ink);
  }

  &--compact {
    @include below(md) {
      flex-direction: row;
      align-items: stretch;
      border-top-width: 1px;
      border-left: 4px solid var(--color-accent);

      .card__img {
        flex: none;
        width: 104px;
        aspect-ratio: 1;
      }

      .card__body {
        justify-content: center;
        gap: var(--space-1);
        padding: var(--space-3) var(--space-4);
      }

      .card__title {
        font-size: 0.85rem;
        overflow-wrap: break-word;
      }

      .card__text {
        display: -webkit-box;
        overflow: hidden;
        font-size: 0.85rem;
        line-height: 1.35;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .card__more {
        display: none;
      }
    }
  }
}
</style>
