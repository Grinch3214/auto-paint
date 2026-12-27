import { hasPage, pagePath } from '@/config/pages'
import { SITE } from '@/config/site'
import { DEFAULT_LOCALE, LOCALES, X_DEFAULT_LOCALE, isPublished } from '@/i18n/locales'
import type { PageId } from '@/types/pages'
import type { Alternate } from '@/types/seo'

/** hreflang-ссылки страницы: опубликованные языки, на которых она есть, + x-default */
export function pageAlternates(id: PageId): Alternate[] {
  const locales = LOCALES.filter((l) => l.published && hasPage(id, l.code))
  // страница на одном языке (статьи блога) — альтернатив нет
  if (locales.length < 2) return []
  const list = locales.map((l) => ({
    hreflang: l.hreflang,
    href: SITE.url + pagePath(id, l.code),
  }))
  // Пока EN не опубликован, x-default указывает на язык корня
  const xDefault = isPublished(X_DEFAULT_LOCALE) ? X_DEFAULT_LOCALE : DEFAULT_LOCALE
  list.push({ hreflang: 'x-default', href: SITE.url + pagePath(id, xDefault) })
  return list
}
