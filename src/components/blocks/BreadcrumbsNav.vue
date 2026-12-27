<script setup lang="ts">
import type { Crumb } from '@/types/seo'

// Путь «Главная › Блог › …» на тёмной шапке страницы; последний пункт — текущая страница
defineProps<{ items: readonly Crumb[]; label: string }>()
</script>

<template>
  <nav class="crumbs" :aria-label="label">
    <ol class="crumbs__list">
      <li v-for="(c, i) in items" :key="c.path" class="crumbs__item">
        <span v-if="i === items.length - 1" aria-current="page">{{ c.name }}</span>
        <RouterLink v-else class="crumbs__link" :to="c.path">{{ c.name }}</RouterLink>
      </li>
    </ol>
  </nav>
</template>

<style scoped lang="scss">
.crumbs {
  margin-bottom: var(--space-4);
  font-size: 0.85rem;
  color: var(--hero-muted);

  &__list {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item + &__item::before {
    content: '›';
    margin-right: var(--space-2);
  }

  &__link {
    color: var(--hero-text);
    text-underline-offset: 2px;
  }
}
</style>
