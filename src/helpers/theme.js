import { ref } from 'vue'

// Current theme name, shared by the theme button and the share screen
export const theme = ref('light')
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
