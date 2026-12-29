import type { Content } from '@/types/content'

export default {
  tape: 'from our booth',
  title: 'Our work',
  lead: "Our customers' cars, from repair to final gloss. Tap a photo to enlarge.",
  openPhoto: 'Open photo: {alt}',
  items: {
    frameDoors: {
      alt: 'Chevrolet Silverado on the frame bench: new front door, repair area by the rear quarter',
      tag: 'frame bench · new doors',
    },
    primerFender: {
      alt: 'Chevrolet rear quarter in primer after body repair',
      tag: 'quarter · primer',
    },
    primerSill: { alt: 'Sill in primer, interior masked before painting', tag: 'sill · prep' },
    wheelsBefore: { alt: 'Wheels before painting: worn finish and chips', tag: 'before' },
    wheelsGloss: { alt: 'Wheel after painting in gloss black', tag: 'wheels · gloss black' },
    frameSill: { alt: 'Chevrolet sill and rear quarter before repair', tag: 'before repair' },
    mattingSide: {
      alt: 'White Chevrolet before painting: arch and sill trims removed, factory clear coat on the side scuffed',
      tag: 'prep · scuffing',
    },
    mattingCloseup: {
      alt: 'Painter scuffing the factory clear coat with an abrasive pad by the wheel arch',
      tag: 'scuffing the clear',
    },
    chevySideAfter: {
      alt: 'White Chevrolet Silverado after body repair and paint on the side: new doors painted to match the body',
      tag: 'side · after paint',
    },
    chevyFuelDoor: {
      alt: 'Chevrolet rear fender after straightening and paint: body-colour fuel door, new black wheel-arch trim',
      tag: 'fender · fuel door · arch',
    },
    chevyDoorsGloss: {
      alt: 'New Chevrolet doors after painting: an even gloss that reflects the neighbouring panels',
      tag: 'new doors · gloss',
    },
    chevyTailgate: {
      alt: 'Chevrolet Silverado tailgate after straightening and paint',
      tag: 'tailgate',
    },
    outlanderScratch: {
      alt: 'Scratches on the rear door of a black Mitsubishi Outlander before paint',
      tag: 'door · scratches',
    },
    outlanderPainting: {
      alt: 'Painter spraying the rear door of a Mitsubishi Outlander in the paint booth',
      tag: 'paint booth',
    },
    outlanderGloss: {
      alt: 'Mitsubishi Outlander rear door after clear coat: black gloss',
      tag: 'door · gloss',
    },
    outlanderRepairZone: {
      alt: 'Repair area by the wheel arch on a Mitsubishi Outlander rear door before paint',
      tag: 'repair area',
    },
    outlanderBaseCoat: {
      alt: 'Painter applying base coat by the arch of a Mitsubishi Outlander rear door',
      tag: 'base coat · blend',
    },
    kiaBumperScrapes: {
      alt: 'Kia Seltos front bumper before repair: deep scratches and worn paint by the fog light',
      tag: 'bumper · before',
    },
    kiaBumperPainting: {
      alt: 'Painter spraying a removed Kia Seltos bumper in the paint booth',
      tag: 'booth painting',
    },
    kiaBumperGloss: {
      alt: 'Kia Seltos bumper right after clear coat: blue gloss reflecting the booth lights',
      tag: 'bumper · gloss',
    },
    kiaBumperAfter: {
      alt: 'Kia Seltos with the bumper painted: the colour matches the body',
      tag: 'bumper · after',
    },
    polishPad: {
      alt: 'Polisher with a foam pad on an orange body',
      tag: 'polishing',
    },
    polishDoors: {
      alt: 'Doors of an orange crossover after polishing: deep gloss, crisp highlights',
      tag: 'doors · gloss',
    },
    polishReflection: {
      alt: 'Side after polishing: a chair reflected in the paint like in a mirror',
      tag: 'reflection',
    },
    polishMirror: {
      alt: 'Mirror and pillar after polishing, highlights without swirls',
      tag: 'mirror · pillar',
    },
    nissanDoorDent: {
      alt: 'Dent low on the rear door of a grey Nissan before repair',
      tag: 'door · dent',
    },
    nissanFenderDent: {
      alt: 'Dent on the Nissan rear quarter next to the fuel door before repair',
      tag: 'quarter · dent',
    },
    nissanScrapes: {
      alt: 'Nissan rear door and quarter in the shop: dents and scraped paint',
      tag: 'door and quarter · before',
    },
    nissanSideAfter: {
      alt: 'Grey Nissan after dent repair and painting of the rear door and quarter',
      tag: 'door and quarter · after',
    },
    nissanFuelDoorGloss: {
      alt: 'Nissan rear quarter after painting: even gloss around the fuel door',
      tag: 'quarter · gloss',
    },
  },
} satisfies Content['works']
