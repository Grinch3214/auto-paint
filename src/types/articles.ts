import type { SectionHeading } from './content'
import type { PriceItemId } from './prices'
import type { ServiceId } from './services'
import type { WorkId } from './works'

export type ArticleId =
  | 'paintCost'
  | 'polishOrPaint'
  | 'wheelPowder'
  | 'localOrWhole'
  | 'bumperRepair'
  | 'rustBatumi'
  | 'usaCar'
  | 'colorMismatch'

export interface Article {
  id: ArticleId
  /** адрес — /blog/<slug> */
  slug: string
  /** даты ISO 'YYYY-MM-DD': на странице не показываем, только разметка и sitemap */
  published: string
  updated?: string
  /** фото в шапке и превью ссылки */
  work: WorkId
  /** услуги по теме: блок в конце статьи и «Статьи по теме» на их страницах */
  services: readonly ServiceId[]
  related?: readonly ArticleId[]
}

export interface ArticleTeaser {
  title: string
  excerpt: string
}

export interface ArticleSection {
  /** якорь для оглавления */
  id: string
  title: string
  /** абзацы: ссылки `[текст](pageId#якорь)`, цены — `{priceId}` */
  paragraphs: readonly string[]
  list?: readonly string[]
  prices?: readonly PriceItemId[]
  /** подразделы с заголовком h3 */
  points?: readonly { title: string; text: string }[]
  /** абзац после списка, цен или подразделов */
  after?: string
  /** наши фото в конце раздела */
  photos?: readonly WorkId[]
}

export interface ArticleBody {
  seoTitle: string
  seoDescription: string
  h1: string
  lead: string
  sections: readonly ArticleSection[]
}

export interface BlogUi {
  nav: string
  seoTitle: string
  seoDescription: string
  h1: string
  lead: string
  home: string
  crumbs: string
  toc: string
  readMore: string
  list: Omit<SectionHeading, 'lead'>
  services: Omit<SectionHeading, 'lead'>
  articles: Omit<SectionHeading, 'lead'>
}
