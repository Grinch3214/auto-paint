import type { TextPart } from '@/types/content'

const LINK = /\[([^\]]+)\]\((\w+)(?:#(\w+))?\)/g


export function parseTextLinks<T extends string>(text: string, pages: readonly T[]): TextPart<T>[] {
  const parts: TextPart<T>[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const [whole, label = '', page, hash] = m
    if (m.index > last) parts.push({ text: text.slice(last, m.index) })
    const known = pages.find((p) => p === page)
    parts.push(known ? { text: label, page: known, hash } : { text: label })
    last = m.index + whole.length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}
