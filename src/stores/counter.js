import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2) // double du compteur
  const isEven = Computed(() => count.value % 2 === 0) // est-ce pair ?

  function increment() {
    count.value++
  }
  function incrementBy(amount) {
    count.value += amount
  }
  return { count, double, isEven, increment, incrementBy}
})
