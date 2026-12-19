import type { Content } from '@/types/content'

export default {
  wheels: {
    before: 'Alloy wheel before painting: peeling clear coat and chips on the rim',
    after: 'The same wheel after painting in gloss black',
  },
  kiaBumper: {
    before:
      'Kia Seltos front bumper before painting: deep scratches and worn paint by the fog light',
    after: 'The same bumper after painting: even gloss, colour matches the body',
  },
} satisfies Content['beforeAfter']
