import type { Content } from '@/types/content'

export default {
  wheels: {
    before: 'Литой диск до покраски: облезший лак и сколы на кромке',
    after: 'Тот же диск после покраски в чёрный глянец',
  },
  kiaBumper: {
    before:
      'Передний бампер Kia Seltos до покраски: глубокие царапины и стёртая краска у противотуманки',
    after: 'Тот же бампер после покраски: ровный глянец, цвет совпадает с кузовом',
  },
} satisfies Content['beforeAfter']
