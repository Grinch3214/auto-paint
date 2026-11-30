export type PairId = 'wheels'

/** два кадра одной вещи с одной точки: файлы public/images/<folder>/<name>-<ширина>.webp */
export interface BeforeAfterPair {
  folder: string
  before: string
  after: string
}

export interface PairText {
  before: string
  after: string
}

export interface BeforeAfterImage {
  src: string
  srcset: string
  alt: string
}
