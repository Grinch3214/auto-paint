import type { Promo } from '@/types/prices'

/** Цена со скидкой, вниз до 5 ₾: скидка не меньше обещанной (390 → 350 при −10 %) */
export function promoPrice(value: number, percent: number): number {
  return Math.floor((value * (100 - percent)) / 100 / 5) * 5
}

/** Момент окончания акции: конец дня `until` по времени Батуми (UTC+4) */
export function promoEndsAt(promo: Promo): number {
  return Date.parse(`${promo.until}T23:59:59+04:00`)
}
