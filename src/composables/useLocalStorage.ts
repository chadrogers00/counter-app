import { ref, watch } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const state = ref<T>(defaultValue)

  const saved = localStorage.getItem(key)
  if (saved !== null) {
    state.value = JSON.parse(saved)
  }

  watch(
    state,
    (v) => {
      localStorage.setItem(key, JSON.stringify(v))
    },
    { deep: true },
  )

  return state
}
