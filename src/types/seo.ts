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
}
