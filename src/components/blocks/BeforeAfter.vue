<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { useI18n } from '@/i18n'
import type { BeforeAfterImage } from '@/types/beforeAfter'

const props = defineProps<{
  before: BeforeAfterImage
  after: BeforeAfterImage
  sizes: string
  /** первый экран: грузить сразу, без lazy */
  eager?: boolean
}>()

const { t } = useI18n()

const root = ref<HTMLElement | null>(null)
const pos = ref(50)
const dragging = ref(false)
// шторка один раз качается при загрузке — подсказка, что её можно тянуть; снимаем при первом касании
const hinting = ref(true)

function moveTo(clientX: number) {
  const rect = root.value?.getBoundingClientRect()
  if (!rect?.width) return
  pos.value = Math.round(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
}

function onDown(e: PointerEvent) {
  if (e.button !== 0) return
  hinting.value = false
  dragging.value = true
  root.value?.setPointerCapture(e.pointerId)
  moveTo(e.clientX)
}

function onMove(e: PointerEvent) {
  if (dragging.value) moveTo(e.clientX)
}

function onUp() {
  dragging.value = false
}
</script>

<template>
  <div
    ref="root"
    class="ba"
    :class="{ 'is-dragging': dragging, 'is-hinting': hinting }"
    :style="{ '--pos': `${pos}%` }"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
  >
    <img
      class="ba__img"
      :src="props.after.src"
      :srcset="props.after.srcset"
      :sizes="sizes"
      :alt="props.after.alt"
      width="1200"
      height="1200"
      :loading="eager ? undefined : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      draggable="false"
    />
    <img
      class="ba__img ba__img--before"
      :src="props.before.src"
      :srcset="props.before.srcset"
      :sizes="sizes"
      :alt="props.before.alt"
      width="1200"
      height="1200"
      :loading="eager ? undefined : 'lazy'"
      draggable="false"
    />

    <span class="tape ba__label ba__label--before" :class="{ 'is-hidden': pos < 15 }">
      {{ t((m) => m.beforeAfter.before) }}
    </span>
    <span class="tape ba__label ba__label--after" :class="{ 'is-hidden': pos > 85 }">
      {{ t((m) => m.beforeAfter.after) }}
    </span>

    <span class="ba__handle" aria-hidden="true">
      <span class="ba__knob">
        <BaseIcon name="chevronLeft" />
        <BaseIcon name="chevronRight" />
      </span>
    </span>

    <!-- клавиатура и скринридеры: обычный ползунок, мышь и палец — через pointer-события выше -->
    <input
      v-model.number="pos"
      class="ba__range"
      type="range"
      min="0"
      max="100"
      :aria-label="t((m) => m.beforeAfter.label)"
      @focus="hinting = false"
    />
  </div>
</template>

<style scoped lang="scss">
@property --pos {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 50%;
}

.ba {
  position: relative;
  overflow: hidden;
  background: var(--hero-1);
  cursor: ew-resize;
  user-select: none;
  // вертикальная прокрутка страницы остаётся за браузером, горизонтальный жест — наш
  touch-action: pan-y;

  &__img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    object-fit: cover;
    pointer-events: none;

    &--before {
      position: absolute;
      inset: 0;
      height: 100%;
      clip-path: inset(0 calc(100% - var(--pos)) 0 0);
    }
  }

  &__label {
    position: absolute;
    top: var(--space-3);
    margin: 0;
    pointer-events: none;

    @include motion {
      transition: opacity 0.2s ease;
    }

    &--before {
      left: var(--space-3);
    }

    &--after {
      right: var(--space-3);
    }

    &.is-hidden {
      opacity: 0;
    }
  }

  &__handle {
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--pos);
    width: 3px;
    margin-left: -1.5px;
    background: var(--color-surface);
    box-shadow: 0 0 6px rgb(0 0 0 / 0.4);
    pointer-events: none;
  }

  &__knob {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-text);
    box-shadow: 0 2px 10px rgb(0 0 0 / 0.35);
    transform: translate(-50%, -50%);

    :deep(svg) {
      width: 16px;
      height: 16px;
    }
  }

  &__range {
    @include visually-hidden;
  }

  &:has(.ba__range:focus-visible) .ba__knob {
    outline: 3px solid var(--color-accent);
    outline-offset: 2px;
  }

  @include motion {
    &.is-hinting {
      animation: ba-hint 1.6s ease-in-out 0.8s 1;
    }

    &.is-dragging .ba__label {
      transition: none;
    }
  }
}

@keyframes ba-hint {
  0%,
  100% {
    --pos: 50%;
  }

  30% {
    --pos: 35%;
  }

  65% {
    --pos: 65%;
  }
}
</style>
