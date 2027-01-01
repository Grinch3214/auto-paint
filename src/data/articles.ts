import type { Article } from '@/types/articles'

// Блог — только на русском (docs/blog.md). Новые статьи — сверху
export const ARTICLES: readonly Article[] = [
  {
    id: 'colorMismatch',
    slug: 'pochemu-kraska-ne-sovpadaet-po-cvetu',
    published: '2027-01-01',
    work: 'chevyDoorsGloss',
    services: ['colorMatch', 'fenderPaint'],
    related: ['localOrWhole', 'paintCost'],
  },
  {
    id: 'usaCar',
    slug: 'avto-iz-ssha-remont-posle-aukciona',
    published: '2026-12-31',
    work: 'frameDoors',
    services: ['bodyRepair', 'panelPaint'],
    related: ['bumperRepair', 'rustBatumi'],
  },
  {
    id: 'rustBatumi',
    slug: 'rzhavchina-na-mashine-v-batumi',
    published: '2026-12-28',
    work: 'nissanScrapes',
    services: ['bodyRepair', 'spotRepair'],
    related: ['localOrWhole', 'bumperRepair'],
  },
  {
    id: 'bumperRepair',
    slug: 'remont-ili-zamena-bampera',
    published: '2026-12-28',
    work: 'kiaBumperAfter',
    services: ['bumperPaint', 'bodyRepair'],
    related: ['localOrWhole', 'paintCost'],
  },
  {
    id: 'localOrWhole',
    slug: 'lokalnaya-pokraska-ili-vsya-detal',
    published: '2026-12-28',
    work: 'outlanderRepairZone',
    services: ['spotRepair', 'panelPaint'],
    related: ['polishOrPaint', 'paintCost'],
  },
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
    related: ['localOrWhole', 'paintCost'],
  },
  {
    id: 'paintCost',
    slug: 'skolko-stoit-pokraska-avto',
    published: '2026-12-28',
    work: 'outlanderBaseCoat',
    services: ['panelPaint', 'fullPaint', 'spotRepair'],
    related: ['localOrWhole', 'polishOrPaint'],
  },
]
