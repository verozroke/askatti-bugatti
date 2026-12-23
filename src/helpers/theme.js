import { ref } from 'vue'

// Current theme name, shared by the button and the background particles
export const theme = ref('light')
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
