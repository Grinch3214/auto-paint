<script setup lang="ts">
import ArticleCard from '@/components/blocks/ArticleCard.vue'
import BreadcrumbsNav from '@/components/blocks/BreadcrumbsNav.vue'
import EstimateSection from '@/components/sections/EstimateSection.vue'
import PageHeroSection from '@/components/sections/PageHeroSection.vue'
import { useJsonLd } from '@/composables/useJsonLd'
import { pagePath } from '@/config/pages'
import { SITE } from '@/config/site'
import { BLOG_UI } from '@/content/ru/articles'
import { ARTICLES } from '@/data/articles'
import { useSeo } from '@/seo/useSeo'
import { fillBrand } from '@/utils/format'
import { breadcrumbSchema } from '@/utils/schema'

useSeo({
  title: () => fillBrand(BLOG_UI.seoTitle, SITE.brand),
  description: () => BLOG_UI.seoDescription,
})

const crumbs = [
  { name: BLOG_UI.home, path: pagePath('home', 'ru') },
  { name: BLOG_UI.nav, path: pagePath('blog', 'ru') },
]

useJsonLd(() => [breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: SITE.url + c.path })))])
</script>

<template>
  <PageHeroSection page="blog" :title="BLOG_UI.h1" :lead="BLOG_UI.lead">
    <BreadcrumbsNav :items="crumbs" :label="BLOG_UI.crumbs" />
  </PageHeroSection>
  <section class="section">
    <span class="tape">{{ BLOG_UI.list.tape }}</span>
    <h2>{{ BLOG_UI.list.title }}</h2>
    <ul class="list">
      <li v-for="a in ARTICLES" :key="a.id" class="list__item">
        <ArticleCard :article="a" compact />
      </li>
    </ul>
  </section>
  <EstimateSection />
</template>

<style scoped lang="scss">
.list {
  display: grid;
  gap: var(--space-4);
  margin: var(--space-6) 0 0;
  padding: 0;
  list-style: none;

  @include below(md) {
    gap: var(--space-2);
  }

  @include above(md) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include above(lg) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  &__item {
    display: flex;

    > * {
      flex: 1;
    }
  }
}
</style>
