import type { Content } from '@/types/content'

export default {
  wheels: {
    before: 'დისკი შეღებვამდე: აქერცლილი ლაქი და ნაჭდევები კიდეზე',
    after: 'იგივე დისკი შავ პრიალა ფერად შეღებვის შემდეგ',
  },
  kiaBumper: {
    before:
      'Kia Seltos-ის წინა ბამპერი შეღებვამდე: ღრმა ნაკაწრები და გაცვეთილი საღებავი ნისლის ფართან',
    after: 'იგივე ბამპერი შეღებვის შემდეგ: თანაბარი ბზინვარება, ფერი ძარას ემთხვევა',
  },
} satisfies Content['beforeAfter']
