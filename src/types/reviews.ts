import type { ServiceId } from './services'

export type ReviewId =
  | 'igorFender'
  | 'egorBodyRepair'
  | 'vetalFullPaint'
  | 'kvPolish'
  | 'aliaksandrDoor'
  | 'smotrilvanaBumper'
  | 'dmWheels'
  | 'maxAntiRain'
  | 'viktoriaFender'

export interface Review {
  id: ReviewId
  author: string
  rating: number
  service: ServiceId
}
