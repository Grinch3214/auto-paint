import type { ServicePageId } from './pages'

export type WorkId =
  | 'frameDoors'
  | 'primerFender'
  | 'primerSill'
  | 'wheelsBefore'
  | 'wheelsGloss'
  | 'frameSill'
  | 'mattingSide'
  | 'mattingCloseup'
  | 'chevySideAfter'
  | 'chevyDoorsGloss'
  | 'chevyFuelDoor'
  | 'chevyTailgate'
  | 'outlanderScratch'
  | 'outlanderPainting'
  | 'outlanderGloss'
  | 'outlanderRepairZone'
  | 'outlanderBaseCoat'
  | 'kiaBumperScrapes'
  | 'kiaBumperPainting'
  | 'kiaBumperGloss'
  | 'kiaBumperAfter'
  | 'polishPad'
  | 'polishDoors'
  | 'polishReflection'
  | 'polishMirror'
  | 'nissanDoorDent'
  | 'nissanFenderDent'
  | 'nissanScrapes'
  | 'nissanSideAfter'
  | 'nissanFuelDoorGloss'

export interface Work {
  id: WorkId
  folder: string
  image: string
  portrait?: boolean
  pages?: readonly ServicePageId[]
  home?: boolean
}
