<script setup lang="ts">
import { computed } from 'vue'
import { ARTICLE_PHOTO_SIZES } from '@/constants/images'
import { WORKS } from '@/data/works'
import { useContent } from '@/i18n'
import { imageSources } from '@/utils/image'
import type { WorkId } from '@/types/works'

// Наши фото внутри статьи: сетка 2 в ряд, подпись — короткий тег работы
const props = defineProps<{ ids: readonly WorkId[] }>()

const content = useContent()

const photos = computed(() =>
  props.ids.flatMap((id) => {
    const work = WORKS.find((w) => w.id === id)
    if (!work) return []
    const text = content.value.works.items[id]
    return [{ id, ...imageSources(work.folder, work.image), alt: text.alt, tag: text.tag }]
  }),
)
</script>

<template>
  <div class="photos">
    <figure v-for="p in photos" :key="p.id" class="photos__item">
      <img
        class="photos__img"
        :src="p.src"
        :srcset="p.srcset"
        :sizes="ARTICLE_PHOTO_SIZES"
        :alt="p.alt"
        width="800"
        height="600"
        loading="lazy"
      />
      <figcaption class="photos__tag mono">{{ p.tag }}</figcaption>
    </figure>
  </div>
</template>

<style scoped lang="scss">
.photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-4);

  &__item {
    margin: 0;
  }

  &__img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: var(--radius);
  }

  &__tag {
    margin-top: var(--space-1);
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }
}
</style>
