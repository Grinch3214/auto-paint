<template>
  <svg class="hat" viewBox="0 0 40 36" aria-hidden="true" focusable="false">
    <path
      class="hat__cap"
      d="M6 27C8 15 14 6 24 4c7-1 12 3 13 10l-3 2c-2-5-6-6-8-4 4 5 7 10 9 15Z"
    />
    <path class="hat__shade" d="M24 4c7-1 12 3 13 10l-3 2c-1-4-4-7-10-12Z" />
    <rect class="hat__fur" x="2" y="25" width="36" height="9" rx="4.5" />
    <circle class="hat__fur" cx="35.5" cy="16" r="4" />
  </svg>
</template>

<style scoped lang="scss">
.hat {
  display: block;
  overflow: visible;

  &__cap {
    fill: var(--hat-red);
  }

  &__shade {
    fill: var(--color-text);
    opacity: 0.18;
  }

  &__fur {
    fill: var(--color-surface);
  }
}
</style>
