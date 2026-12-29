<script setup lang="ts">
import { computed } from 'vue'
import BreadcrumbsNav from '@/components/blocks/BreadcrumbsNav.vue'
import ArticleBodySection from '@/components/sections/ArticleBodySection.vue'
import EstimateSection from '@/components/sections/EstimateSection.vue'
import PageHeroSection from '@/components/sections/PageHeroSection.vue'
import RelatedArticlesSection from '@/components/sections/RelatedArticlesSection.vue'
import RelatedServicesSection from '@/components/sections/RelatedServicesSection.vue'
import { useJsonLd } from '@/composables/useJsonLd'
import { pagePath } from '@/config/pages'
import { SITE } from '@/config/site'
import { BLOG_UI } from '@/content/ru/articles'
import { ARTICLE_BODIES } from '@/content/ru/articles/bodies'
import { ARTICLES } from '@/data/articles'
import { PRICE_GROUPS } from '@/data/prices'
import { WORKS } from '@/data/works'
import { useSeo } from '@/seo/useSeo'
import { fillBrand, fillPrices } from '@/utils/format'
import { ogImageUrl } from '@/utils/image'
import { blogPostingSchema, breadcrumbSchema } from '@/utils/schema'
import type { ArticleId } from '@/types/articles'

const props = defineProps<{ id: ArticleId }>()

const article = computed(() => {
  const found = ARTICLES.find((a) => a.id === props.id)
  if (!found) throw new Error(`Unknown article: ${props.id}`)
  return found
})
const body = computed(() => ARTICLE_BODIES[props.id])
const work = computed(() => WORKS.find((w) => w.id === article.value.work))
const ogImage = computed(() => work.value && ogImageUrl(work.value.image))
const modified = computed(() => article.value.updated ?? article.value.published)
// в описании для поиска — обычные цены, без акции: сниппет живёт в выдаче неделями
const description = computed(() => fillPrices(body.value.seoDescription, PRICE_GROUPS))
const crumbs = computed(() => [
  { name: BLOG_UI.home, path: pagePath('home', 'ru') },
  { name: BLOG_UI.nav, path: pagePath('blog', 'ru') },
  { name: body.value.h1, path: pagePath(props.id, 'ru') },
])

useSeo({
  title: () => fillBrand(body.value.seoTitle, SITE.brand),
  description: () => description.value,
  image: () => ogImage.value,
})

useJsonLd(() => [
  blogPostingSchema({
    url: SITE.url + pagePath(props.id, 'ru'),
    siteUrl: SITE.url,
    brand: SITE.brand,
    headline: body.value.h1,
    description: description.value,
    image: SITE.url + (ogImage.value ?? SITE.ogImage),
    published: article.value.published,
    modified: modified.value,
  }),
  breadcrumbSchema(crumbs.value.map((c) => ({ name: c.name, url: SITE.url + c.path }))),
])
</script>

<template>
  <PageHeroSection :page="id" :title="body.h1" :lead="body.lead" :work="article.work">
    <BreadcrumbsNav :items="crumbs" :label="BLOG_UI.crumbs" />
  </PageHeroSection>
  <ArticleBodySection :sections="body.sections" />
  <EstimateSection />
  <RelatedServicesSection :ids="article.services" :heading="BLOG_UI.services" />
  <RelatedArticlesSection v-if="article.related" :ids="article.related" />
</template>
