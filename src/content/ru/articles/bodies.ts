import type { ArticleBody, ArticleId } from '@/types/articles'
import paintCost from './paintCost'
import polishOrPaint from './polishOrPaint'

// Тексты статей целиком — только для страницы статьи; список и карточки берут ARTICLE_TEASERS
export const ARTICLE_BODIES = {
  paintCost,
  polishOrPaint,
} satisfies Record<ArticleId, ArticleBody>
