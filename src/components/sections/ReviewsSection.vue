<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import GoogleMark from '@/components/GoogleMark.vue'
import { pagePath } from '@/config/pages'
import { SITE } from '@/config/site'
import { HOME_REVIEWS_LIMIT, REVIEWS, SERVICE_PAGE_REVIEWS_LIMIT } from '@/data/reviews'
import { SERVICES } from '@/data/services'
import { useContent, useI18n } from '@/i18n'
import { fillVars } from '@/utils/format'
import type { ServiceId } from '@/types/services'

const props = defineProps<{ page?: ServiceId }>()

const { locale } = useI18n()
const content = useContent()

const reviews = computed(() => {
  const list = props.page
    ? [
        ...REVIEWS.filter((r) => r.service === props.page),
        ...REVIEWS.filter((r) => r.service !== props.page),
      ].slice(0, SERVICE_PAGE_REVIEWS_LIMIT)
    : REVIEWS.slice(0, HOME_REVIEWS_LIMIT)
  return list.map((r) => {
    const service = SERVICES.find((s) => s.id === r.service)
    return {
      ...r,
      text: content.value.reviews.items[r.id],
      serviceTitle: content.value.services.items[r.service].title,
      // на странице самой услуги ссылка вела бы на эту же страницу
      servicePath:
        service?.page && r.service !== props.page ? pagePath(service.page, locale.value) : null,
      starsLabel: fillVars(content.value.reviews.stars, { value: String(r.rating) }),
    }
  })
})
</script>

<template>
  <section id="reviews" class="section">
    <span class="tape">{{ content.reviews.tape }}</span>
    <h2>{{ content.reviews.title }}</h2>
    <p class="lead">{{ content.reviews.lead }}</p>

    <ul class="reviews">
      <li v-for="r in reviews" :key="r.id" class="review">
        <span class="review__head">
          <span class="stars" role="img" :aria-label="r.starsLabel">
            <BaseIcon v-for="i in r.rating" :key="i" name="star" />
          </span>
          <GoogleMark class="review__google" />
        </span>
        <p class="review__text">{{ r.text }}</p>
        <p class="review__meta">
          <span class="review__author">{{ r.author }}</span>
          <RouterLink v-if="r.servicePath" class="review__service" :to="r.servicePath">
            {{ r.serviceTitle }}
          </RouterLink>
          <span v-else class="review__service">{{ r.serviceTitle }}</span>
        </p>
        <p v-if="content.reviews.translated" class="review__note">
          {{ content.reviews.translated }}
        </p>
      </li>
    </ul>

    <div class="cta">
      <a class="btn" :href="SITE.googleReviewsUrl" target="_blank" rel="noopener">
        {{ content.reviews.allReviews }}
      </a>
      <a class="btn btn--ghost" :href="SITE.googleWriteReviewUrl" target="_blank" rel="noopener">
        {{ content.reviews.writeReview }}
      </a>
    </div>
  </section>
</template>

<style scoped lang="scss">
.stars {
  display: inline-flex;
  gap: 2px;
  color: var(--color-star);

  :deep(path) {
    fill: currentColor;
  }
}

.reviews {
  margin: var(--space-6) 0 0;
  padding: 0;
  list-style: none;

  // телефон и планшет: лента со свайпом, край следующего отзыва виден справа
  @include below(lg) {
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

  @include above(lg) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-4);
  }
}

.review {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-accent);
  border-radius: var(--radius);

  @include below(lg) {
    flex: 0 0 45%;
    scroll-snap-align: start;
  }

  @include below(md) {
    flex-basis: 85%;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__google {
    font-size: 1.1rem;
  }

  &__text {
    margin: 0;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-1) var(--space-3);
    // карточки в ряду одной высоты — подпись прижата к низу
    margin: auto 0 0;
    font-size: 0.9rem;
  }

  &__author {
    font-weight: 700;
  }

  &__service {
    color: var(--color-text-muted);
  }

  a.review__service {
    color: var(--accent-ink);
  }

  &__note {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.8rem;
  }
}
</style>
