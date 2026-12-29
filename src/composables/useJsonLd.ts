import { computed } from 'vue'
import { useHead } from '@unhead/vue'

/** Разметка schema.org в <head>: одна или несколько схем */
export function useJsonLd(schemas: () => readonly object[]) {
  useHead({
    script: computed(() =>
      schemas().map((s) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(s) })),
    ),
  })
}
