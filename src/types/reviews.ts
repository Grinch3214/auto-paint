import type { ServiceId } from './services'

export type ReviewId =
  | 'igorFender'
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
