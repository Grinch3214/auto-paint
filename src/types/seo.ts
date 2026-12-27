export interface SeoInput {
  title: () => string
  description?: () => string
  image?: () => string | undefined
  noindex?: boolean
}

export interface Alternate {
  hreflang: string
  href: string
}

export interface PrerenderEntry {
  path: string
  alternates: Alternate[]
  /** дата изменения для sitemap, 'YYYY-MM-DD' */
  lastmod?: string
}

/** пункт хлебных крошек: путь на сайте (без домена) */
export interface Crumb {
  name: string
  path: string
}
