<script setup lang="ts">
import { computed } from 'vue'
import { pageIdsFor, pagePath } from '@/config/pages'
import { usePromo } from '@/composables/usePromo'
import { PRICE_GROUPS } from '@/data/prices'
import { useI18n } from '@/i18n'
import { fillPrices } from '@/utils/format'
import { parseTextLinks } from '@/utils/textLinks'

// Текст со ссылками `[текст](pageId#якорь)` и ценами `{priceId}`; обёртку (p, li) задаёт родитель
const props = defineProps<{ text: string }>()

const { locale } = useI18n()
const { apply } = usePromo()

const parts = computed(() =>
  parseTextLinks(fillPrices(props.text, PRICE_GROUPS, apply), pageIdsFor(locale.value)),
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <RouterLink
      v-if="part.page"
      class="linked-text__link"
      :to="{ path: pagePath(part.page, locale), hash: part.hash ? `#${part.hash}` : '' }"
      >{{ part.text }}</RouterLink
    ><template v-else>{{ part.text }}</template>
  </template>
</template>

<style scoped lang="scss">
.linked-text__link {
  color: var(--accent-ink);
  text-underline-offset: 2px;
}
</style>
