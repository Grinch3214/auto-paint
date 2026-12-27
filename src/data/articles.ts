import type { Article } from '@/types/articles'

// Блог — только на русском (docs/blog.md). Новые статьи — сверху
export const ARTICLES: readonly Article[] = [
  {
    id: 'wheelPowder',
    slug: 'pokraska-diskov-poroshok-ili-kraska',
    published: '2026-12-28',
    work: 'wheelsGloss',
    services: ['wheelPaint'],
    related: ['paintCost', 'polishOrPaint'],
  },
  {
    id: 'polishOrPaint',
    slug: 'polirovka-ili-pokraska',
    published: '2026-12-28',
    work: 'polishDoors',
    services: ['polishing', 'spotRepair'],
    related: ['paintCost'],
  },
  {
    id: 'paintCost',
    slug: 'skolko-stoit-pokraska-avto',
    published: '2026-12-28',
    work: 'outlanderBaseCoat',
    services: ['panelPaint', 'fullPaint', 'spotRepair'],
    related: ['polishOrPaint'],
  },
]
