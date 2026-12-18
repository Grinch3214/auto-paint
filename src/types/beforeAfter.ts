export type PairId = 'wheels' | 'kiaBumper'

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
