import type { ArticleBody, ArticleId } from '@/types/articles'
import paintCost from './paintCost'
import polishOrPaint from './polishOrPaint'
import rustBatumi from './rustBatumi'
import bumperRepair from './bumperRepair'
import localOrWhole from './localOrWhole'
import wheelPowder from './wheelPowder'
import usaCar from './usaCar'

// Тексты статей целиком — только для страницы статьи; список и карточки берут ARTICLE_TEASERS
export const ARTICLE_BODIES = {
  paintCost,
  polishOrPaint,
  wheelPowder,
  localOrWhole,
  bumperRepair,
  rustBatumi,
  usaCar,
} satisfies Record<ArticleId, ArticleBody>
