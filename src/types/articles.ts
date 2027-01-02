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
  | 'puttyLayer'

export interface Article {
  id: ArticleId
  slug: string
  published: string
  updated?: string
  work: WorkId
  services: readonly ServiceId[]
  related?: readonly ArticleId[]
}

export interface ArticleTeaser {
  title: string
  excerpt: string
}

export interface ArticleSection {
  id: string
  title: string
  paragraphs: readonly string[]
  list?: readonly string[]
  prices?: readonly PriceItemId[]
  points?: readonly { title: string; text: string }[]
  after?: string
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
