import type { PriceItemId } from './prices'

export type BlockId =
  // покраска деталей
  | 'bumper'
  | 'hood'
  | 'fender'
  | 'door'
  | 'roof'
  | 'sill'
  | 'small'
  // бампер
  | 'bumperPaint'
  | 'bumperPlastic'
  | 'bumperLocal'
  | 'bumperNew'
  | 'bumperSensors'
  // крыло
  | 'fenderFront'
  | 'fenderRear'
  | 'fenderDents'
  | 'fenderArch'
  | 'fenderColor'
  | 'fenderNew'
  // полная покраска
  | 'fullWhen'
  | 'fullOpenings'
  | 'fullColorChange'
  | 'fullPrep'
  // локальная покраска
  | 'spotPolishOrPaint'
  | 'spotChips'
  | 'spotScratches'
  | 'spotLimits'
  // полировка
  | 'polishBody'
  | 'headlights'
  | 'preSale'
  // кузовной ремонт
  | 'dents'
  | 'frame'
  | 'welding'
  | 'sills'
  | 'plastic'
  | 'rustproofing'
  // диски
  | 'wheelPaint'
  | 'curbRash'
  | 'wheelColors'
  | 'calipers'
  | 'tireService'
  // детейлинг
  | 'ppfFull'
  | 'ppfParts'
  | 'ppfAfterPaint'
  | 'wrap'
  | 'lightsFilm'
  | 'ppfCare'
  | 'leather'
  | 'flood'
  | 'antiRain'
  | 'soundproofing'

export interface ServiceBlock {
  id: BlockId
  prices?: readonly PriceItemId[]
}
