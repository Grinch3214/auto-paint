import type { PageId } from './pages'
import type { PriceItemId } from './prices'

export type ServiceId =
  | 'fullPaint'
  | 'panelPaint'
  | 'bumperPaint'
  | 'fenderPaint'
  | 'spotRepair'
  | 'wheelPaint'
  | 'bodyRepair'
  | 'polishing'
  | 'detailing'
  | 'colorMatch'

export interface Service {
  id: ServiceId
  page?: PageId
  home?: false
  fromPrice?: PriceItemId
}
