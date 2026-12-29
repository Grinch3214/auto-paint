export const IMAGES_BASE = '/images'

export const IMAGE_WIDTHS = [400, 800, 1200] as const

export const LOGO = {
  folder: 'brand',
  name: 'autoatelier',
  widths: [320, 640, 960],
  width: 2040,
  height: 547,
} as const

/** sizes для фото или слайдера «до/после» в hero страницы услуги (карточка до 440px) */
export const HERO_SNAPSHOT_SIZES = '(min-width: 480px) 440px, 90vw'

/** sizes для фото в сетке работ: на мобиле карусель (обычное 80%, вертикальное 45%) */
export const WORK_SIZES = {
  landscape: '(min-width: 768px) 25vw, 80vw',
  portrait: '(min-width: 768px) 25vw, 45vw',
} as const

/** sizes для шагов истории машины: телефон — лента 80%, планшет — 2 в ряд, десктоп — 4 */
export const CASE_SIZES = '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 80vw'

/** то же для главной: на десктопе 6 в ряд */
export const WORK_SIZES_DENSE = {
  landscape: '(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 80vw',
  portrait: '(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 45vw',
} as const

/** sizes для карточки статьи в блоге: телефон — на всю ширину, дальше 2 и 3 в ряд */
export const ARTICLE_CARD_SIZES = '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw'

/** sizes для фото внутри статьи: 2 в ряд в колонке текста (~72ch) */
export const ARTICLE_PHOTO_SIZES = '(min-width: 800px) 380px, 50vw'

export const OG_FOLDER = 'og'
export const HOME_OG_IMAGE = 'chevy-side-after'

export const HERO_BG_VIDEO = {
  wide: '/video/booth-red-1280.mp4',
  square: '/video/booth-red-720sq.mp4',
} as const
