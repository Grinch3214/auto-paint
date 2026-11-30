import type { BeforeAfterPair, PairId } from '@/types/beforeAfter'

// кадры квадратные и совмещены по детали: центр и размер диска в обоих совпадают
export const BEFORE_AFTER = {
  wheels: { folder: 'works', before: 'wheels-ba-before', after: 'wheels-ba-after' },
} as const satisfies Record<PairId, BeforeAfterPair>
