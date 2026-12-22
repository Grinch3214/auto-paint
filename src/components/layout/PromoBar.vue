<script setup lang="ts">
import BaseIcon from '@/components/BaseIcon.vue'
import { pagePath } from '@/config/pages'
import { usePromo } from '@/composables/usePromo'
import { useI18n } from '@/i18n'
import { fillVars } from '@/utils/format'

const { t, locale } = useI18n()
const { active, percent } = usePromo()
</script>

<template>
  <RouterLink
    v-if="active"
    class="promo"
    :to="pagePath('prices', locale)"
    :aria-label="
      fillVars(
        t((m) => m.promo.label),
        { percent: String(percent) },
      )
    "
  >
    <span class="promo__inner">
      <BaseIcon name="snowflake" class="promo__flake" />
      <span class="promo__badge">−{{ percent }}%</span>
      <span class="promo__text">{{ t((m) => m.promo.text) }}</span>
      <span class="promo__cta">{{ t((m) => m.promo.cta) }} →</span>
    </span>
    <span class="promo__garland" aria-hidden="true" />
  </RouterLink>
</template>

<style scoped lang="scss">
.promo {
  position: relative;
  // выше шапки: на телефоне её фон уходит вверх (::before) и иначе закрыл бы плашку
  z-index: 21;
  display: block;
  overflow: hidden;
  color: var(--on-accent);
  background: linear-gradient(90deg, var(--accent-ink), var(--color-accent) 50%, var(--accent-ink));
  text-decoration: none;

  // снег: 4 слоя точек с «неровным» шагом — в кадре нет ровных рядов.
  // За цикл каждый слой сдвигается на целое число своих клеток (бесшовно),
  // поэтому скорость и снос вбок у слоёв разные
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle, var(--snow) 1px, transparent 1.6px),
      radial-gradient(circle, var(--snow) 1.4px, transparent 2px),
      radial-gradient(circle, var(--snow) 1px, transparent 1.6px),
      radial-gradient(circle, var(--snow) 1.8px, transparent 2.5px);
    background-size:
      47px 29px,
      83px 53px,
      61px 37px,
      113px 71px;
    background-position:
      0 0,
      31px 17px,
      12px 9px,
      70px 40px;
    opacity: 0.55;
    pointer-events: none;

    @include motion {
      animation: promo-snow 16s linear infinite;
    }
  }

  // блик пробегает по плашке раз в несколько секунд
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    width: 40%;
    background: linear-gradient(100deg, transparent, var(--shine), transparent);
    transform: translateX(-120%);
    pointer-events: none;

    @include motion {
      animation: promo-shine 5s ease-in-out infinite;
    }
  }

  &__inner {
    @include container;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
    // текст над снегом; сверху место под гирлянду
    position: relative;
    z-index: 1;
    min-height: 40px;
    padding-block: var(--space-2) var(--space-1);
    font-size: 0.85rem;
    font-weight: 600;
    text-align: center;
  }

  &__flake {
    flex: none;
    width: 1.1em;
    height: 1.1em;
    opacity: 0.9;

    @include below(sm) {
      display: none;
    }
  }

  &__badge {
    flex: none;
    padding: 2px 10px;
    border-radius: 999px;
    font-family: var(--font-display);
    font-size: 0.8rem;
    color: var(--on-accent);
    background: var(--hat-red);

    @include motion {
      animation: promo-pulse 2.5s ease-in-out infinite;
    }
  }

  // гирлянда по верхнему краю: огоньки четырёх цветов, слегка мерцают
  &__garland {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 6px;
    background-image:
      radial-gradient(circle, var(--hat-red) 2px, transparent 2.6px),
      radial-gradient(circle, var(--garland-gold) 2px, transparent 2.6px),
      radial-gradient(circle, var(--garland-green) 2px, transparent 2.6px),
      radial-gradient(circle, var(--garland-white) 2px, transparent 2.6px);
    background-size: 72px 6px;
    background-position:
      0 0,
      18px 0,
      36px 0,
      54px 0;
    background-repeat: repeat-x;
    pointer-events: none;

    @include motion {
      animation: promo-twinkle 2.4s ease-in-out infinite;
    }
  }

  &__cta {
    flex: none;
    font-weight: 800;
    text-decoration: underline;
    text-underline-offset: 3px;

    @include below(sm) {
      display: none;
    }
  }
}

@keyframes promo-shine {
  0%,
  55% {
    transform: translateX(-120%);
  }

  100% {
    transform: translateX(320%);
  }
}

@keyframes promo-snow {
  to {
    background-position:
      47px 58px,
      31px 70px,
      -49px 46px,
      70px 182px;
  }
}

@keyframes promo-twinkle {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.55;
  }
}

@keyframes promo-pulse {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }
}
</style>
