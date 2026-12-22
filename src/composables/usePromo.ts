import { onMounted, ref } from 'vue'
import { PROMO } from '@/config/site'
import { promoEndsAt, promoPrice } from '@/utils/promo'

// общее состояние: при сборке акция включена по конфигу, дату проверяем только в браузере
// после монтирования — иначе HTML пререндера и клиента разойдутся
const active = ref(PROMO !== null)

export function usePromo() {
  onMounted(() => {
    if (PROMO && Date.now() > promoEndsAt(PROMO)) active.value = false
  })

  const apply = (value: number) =>
    active.value && PROMO ? promoPrice(value, PROMO.percent) : value

  return { active, percent: PROMO?.percent ?? 0, apply }
}
