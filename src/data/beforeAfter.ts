import type { BeforeAfterPair, PairId } from '@/types/beforeAfter'

export const BEFORE_AFTER = {
  wheels: { folder: 'works', before: 'wheels-ba-before', after: 'wheels-ba-after' },
  kiaBumper: { folder: 'works', before: 'kia-bumper-ba-before', after: 'kia-bumper-ba-after' },
} as const satisfies Record<PairId, BeforeAfterPair>
