import { ref } from 'vue'

const dark = ref(document.documentElement.classList.contains('dark'))

function apply() {
  document.documentElement.classList.toggle('dark', dark.value)
  localStorage.setItem('theme', dark.value ? 'dark' : 'light')
}

function toggle() {
  dark.value = !dark.value
  apply()
}

export function useTheme() {
  return { dark, toggle }
}