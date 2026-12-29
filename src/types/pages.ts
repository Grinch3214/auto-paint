import type { Component } from 'vue'
import type { ArticleId } from './articles'
import type { Locale } from './i18n'

export type ServicePageId =
  | 'fullPaint'
  | 'panelPaint'
  | 'bumperPaint'
  | 'fenderPaint'
  | 'spotRepair'
  | 'wheelPaint'
  | 'bodyRepair'
  | 'polishing'
  | 'detailing'

export type PageId =
  | 'home'
  | 'contacts'
  | 'colorMatch'
  | 'prices'
  | 'privacy'
  | 'blog'
  | ServicePageId
  | ArticleId

export interface PageDef {
  id: PageId
  /** нет слага для языка — страницы на этом языке нет (блог только на русском) */
  slugs: Partial<Record<Locale, string>>
  component: () => Promise<Component>
  props?: Record<string, unknown>
}
