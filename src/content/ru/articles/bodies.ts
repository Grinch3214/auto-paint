import type { ArticleBody, ArticleId } from '@/types/articles'
import paintCost from './paintCost'

// Тексты статей целиком — только для страницы статьи; список и карточки берут ARTICLE_TEASERS
export const ARTICLE_BODIES = {
  paintCost,
} satisfies Record<ArticleId, ArticleBody>
