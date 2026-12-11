<script setup lang="ts">
import { useNavLinks } from '@/composables/useNavLinks'
import { SEASON, SITE } from '@/config/site'
import { LOGO } from '@/constants/images'
import { useI18n } from '@/i18n'
import { imageSources } from '@/utils/image'
import LogoHat from './LogoHat.vue'

defineProps<{ tagline?: boolean; compact?: boolean }>()

const { t } = useI18n()
const { home } = useNavLinks()

const logo = imageSources(LOGO.folder, LOGO.name, LOGO.widths)
</script>

<template>
  <RouterLink :to="home" class="logo" :class="{ 'logo--compact': compact }">
    <span class="logo__mark">
      <img
        class="logo__img"
        :src="logo.src"
        :srcset="logo.srcset"
        :sizes="compact ? '160px' : '220px'"
        :alt="SITE.brand"
        :width="LOGO.width"
        :height="LOGO.height"
        :loading="compact ? undefined : 'lazy'"
      />
      <LogoHat v-if="SEASON.newYearHat" class="logo__hat" />
    </span>
    <span v-if="tagline" class="logo__tagline">{{ t((m) => m.footer.tagline) }}</span>
  </RouterLink>
</template>

<style scoped lang="scss">
.logo {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  text-decoration: none;

  &__mark {
    position: relative;
    display: block;
  }

  &__img {
    display: block;
    width: auto;
    height: 56px;
  }

  // координаты — от картинки логотипа: колпак краскопульта в правом верхнем углу
  &__hat {
    position: absolute;
    top: 1.5%;
    left: 95%;
    width: 10%;
    transform: translate(-50%, -66%) rotate(-12deg);
    transform-origin: 50% 90%;
    pointer-events: none;
  }

  @include motion {
    &__hat {
      transition: transform 0.3s ease;
    }

    &:hover &__hat {
      transform: translate(-50%, -66%) rotate(-22deg);
    }
  }

  &--compact &__img {
    height: 40px;

    @include below(sm) {
      height: 32px;
    }
  }

  &__tagline {
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: var(--caps);
    opacity: 0.6;
  }
}
</style>
