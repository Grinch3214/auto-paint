import type { Component } from 'vue'
import type { Locale } from './i18n'

export type ServicePageId =
  | 'fullPaint'
  | 'panelPaint'
  | 'bumperPaint'
  | 'fenderPaint'
  | 'spotRepair'
  | 'wheelPaint'
  | 'bodyRepair'
  | 'polishing'
  | 'detailing'

export type PageId = 'home' | 'contacts' | 'colorMatch' | 'prices' | 'privacy' | ServicePageId

export interface PageDef {
  id: PageId
  slugs: Record<Locale, string>
  component: () => Promise<Component>
  props?: Record<string, unknown>
}
