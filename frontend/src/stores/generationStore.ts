import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGenerationStore = defineStore('generation', () => {
  const history = ref<string[]>([])
  const credits = ref(100)

  const addToHistory = (url: string) => {
    history.value.unshift(url)
  }

  const deductCredits = (amount: number) => {
    if (credits.value >= amount) {
      credits.value -= amount
      return true
    }
    return false
  }

  return {
    history,
    credits,
    addToHistory,
    deductCredits
  }
})
