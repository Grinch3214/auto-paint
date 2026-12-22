// Бренд AutoAtelier, домен autoatelier.ge. Телефон — для звонков и WhatsApp. Telegram: публичный @autoatelier_ge + отдельная закрытая группа для заявок с сайта
const GEO = { latitude: 41.61509, longitude: 41.61972 } as const

// Карточка Google Business: CID — для ссылки и встроенной карты, Place ID — для маршрута.
// Маршрут по тексту адреса уводит к соседям (Okey Motors); формат api=1 понимает и приложение на телефоне
const GOOGLE_PLACE = {
  cid: '10854773661695640900',
  placeId: 'ChIJke80ECGPZ0ARRIWiXiLno5Y',
} as const

const YANDEX_MAPS_URL = 'https://yandex.com.ge/maps/org/136104120873/'

import type { Promo } from '@/types/prices'

/** Акция на сайте: null — акции нет. Цены считаются от data/prices.ts, после `until` скидка выключается сама */
export const PROMO: Promo | null = { percent: 10, until: '2027-01-15' }

export const SEASON = {
  newYearHat: true,
} as const

export const SITE = {
  url: 'https://autoatelier.ge', // без слэша на конце
  brand: 'AutoAtelier',
  /** только цифры с кодом страны — так его ждёт wa.me */
  phone: '995571285005',
  phoneDisplay: '+995 571 28 50 05',
  email: 'info@autoatelier.ge',
  geo: GEO,
  /** адрес для разметки schema.org — латиницей, не зависит от языка страницы */
  schemaAddress: {
    streetAddress: '35a Kakhaberi St',
    addressLocality: 'Batumi',
    addressRegion: 'Adjara',
    postalCode: '6000',
    addressCountry: 'GE',
  },
  /** часы работы для разметки; текст для людей — в словарях (contactInfo) */
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
  /** картинка для превью ссылок (WhatsApp, Facebook, Telegram) */
  ogImage: '/og-image.png',
  mapsUrl: `https://maps.google.com/?cid=${GOOGLE_PLACE.cid}`,
  mapsRouteUrl: `https://www.google.com/maps/dir/?api=1&destination=AutoAtelier&destination_place_id=${GOOGLE_PLACE.placeId}`,
  yandexMapsUrl: YANDEX_MAPS_URL,
  wazeUrl: `https://waze.com/ul?ll=${GEO.latitude},${GEO.longitude}&navigate=yes`,
  googleReviewsUrl: `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE.placeId}`,
  googleWriteReviewUrl: `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE.placeId}`,
  mapsEmbedUrl: `https://maps.google.com/maps?cid=${GOOGLE_PLACE.cid}&output=embed`,
  instagram: {
    url: 'https://www.instagram.com/autoatelier.ge/',
    handle: '@autoatelier.ge',
  },
  telegram: {
    url: 'https://t.me/autoatelier_ge',
    handle: '@autoatelier_ge',
  },
  profiles: [
    `https://maps.google.com/?cid=${GOOGLE_PLACE.cid}`,
    'https://www.instagram.com/autoatelier.ge/',
    'https://t.me/autoatelier_ge',
    'https://www.tiktok.com/@autoatelier.ge',
    'https://www.threads.com/@autoatelier.ge',
    YANDEX_MAPS_URL,
    'https://2gis.ge/batumi/firm/70000001098243594',
    'https://www.facebook.com/profile.php?id=61597736754182',
  ],
  copyrightYear: 2026,
} as const
