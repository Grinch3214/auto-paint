<script setup lang="ts">
import ArticlePhotos from '@/components/blocks/ArticlePhotos.vue'
import LinkedText from '@/components/blocks/LinkedText.vue'
import PriceRows from '@/components/blocks/PriceRows.vue'
import { BLOG_UI } from '@/content/ru/articles'
import type { ArticleSection } from '@/types/articles'

// Текст статьи: оглавление и разделы h2 (подразделы h3, списки, цены из общей таблицы)
defineProps<{ sections: readonly ArticleSection[] }>()
</script>

<template>
  <div class="section article">
    <nav class="toc" :aria-label="BLOG_UI.toc">
      <p class="toc__title">{{ BLOG_UI.toc }}</p>
      <ol class="toc__list">
        <li v-for="s in sections" :key="s.id">
          <a class="toc__link" :href="`#${s.id}`">{{ s.title }}</a>
        </li>
      </ol>
    </nav>

    <section v-for="s in sections" :id="s.id" :key="s.id" class="article__part">
      <h2 class="article__title">{{ s.title }}</h2>
      <p v-for="(text, i) in s.paragraphs" :key="i"><LinkedText :text="text" /></p>
      <ul v-if="s.list" class="article__list">
        <li v-for="(text, i) in s.list" :key="i"><LinkedText :text="text" /></li>
      </ul>
      <!-- обёртка: свой padding у корня PriceRows перебил бы рамку -->
      <div v-if="s.prices" class="article__prices"><PriceRows :items="s.prices" /></div>
      <template v-if="s.points">
        <div v-for="p in s.points" :key="p.title" class="article__point">
          <h3 class="article__subtitle">{{ p.title }}</h3>
          <p><LinkedText :text="p.text" /></p>
        </div>
      </template>
      <p v-if="s.after"><LinkedText :text="s.after" /></p>
      <ArticlePhotos v-if="s.photos" :ids="s.photos" />
    </section>
  </div>
</template>

<style scoped lang="scss">
.article {
  max-width: calc(72ch + 2 * var(--gutter));
  font-size: 1.05rem;
  line-height: 1.65;

  p {
    margin: 0 0 var(--space-4);
  }

  &__part {
    margin-top: var(--space-12);
    // под липкой шапкой якорь не прячет заголовок
    scroll-margin-top: calc(var(--header-h) + var(--space-4));
  }

  &__title {
    margin-bottom: var(--space-4);
    font-size: clamp(1.4rem, 3.5vw, 2rem);
    line-height: 1.15;
  }

  &__subtitle {
    margin-bottom: var(--space-2);
    font-family: var(--font-display);
    font-size: 1.05rem;
    text-transform: var(--caps);
  }

  &__point {
    padding-left: var(--space-4);
    border-left: 4px solid var(--color-accent);
    margin-bottom: var(--space-4);
  }

  &__list {
    margin: 0 0 var(--space-4);
    padding-left: var(--space-6);

    li + li {
      margin-top: var(--space-2);
    }
  }

  &__prices {
    margin-bottom: var(--space-4);
    padding: var(--space-4) var(--space-6);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
  }
}

.toc {
  padding: var(--space-4) var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius);

  &__title {
    margin: 0 0 var(--space-2);
    font-family: var(--font-display);
    font-size: 0.95rem;
    text-transform: var(--caps);
  }

  &__list {
    margin: 0;
    padding-left: var(--space-6);
    font-size: 0.95rem;
  }

  &__link {
    color: var(--accent-ink);
    text-underline-offset: 2px;
  }
}
</style>
