import type { Review } from '@/types/reviews'

// Отзывы из карточки Google Business, тексты — content/<lang>/reviews.ts (ru — оригинал, ka/en — перевод).
// Новые отзывы добавлять раз в месяц
export const REVIEWS: readonly Review[] = [
  { id: 'igorFender', author: 'Игорь О.', rating: 5, service: 'fenderPaint' },
  { id: 'vetalFullPaint', author: 'Vetal S.', rating: 5, service: 'fullPaint' },
  { id: 'kvPolish', author: 'K V', rating: 5, service: 'polishing' },
  { id: 'aliaksandrDoor', author: 'Aliaksandr L.', rating: 5, service: 'panelPaint' },
  { id: 'smotrilvanaBumper', author: 'Smotrilvana', rating: 5, service: 'bumperPaint' },
  { id: 'dmWheels', author: 'Dm Br', rating: 5, service: 'wheelPaint' },
  { id: 'maxAntiRain', author: 'Max', rating: 5, service: 'detailing' },
  { id: 'viktoriaFender', author: 'Виктория П.', rating: 5, service: 'fenderPaint' },
]

export const SERVICE_PAGE_REVIEWS_LIMIT = 3
export const HOME_REVIEWS_LIMIT = 6
