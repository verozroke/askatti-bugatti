import { defineStore } from 'pinia'

const read = () => {
    try {
        return localStorage.getItem('lang')
    } catch {
        return null
    }
}

const useLanguageStore = defineStore('languageStore', {
    state: () => ({
        lang: read() === 'ja' ? 'ja' : 'en',
    }),
    actions: {
        toggle() {
            this.lang = this.lang === 'en' ? 'ja' : 'en'
            document.documentElement.lang = this.lang
            try {
                localStorage.setItem('lang', this.lang)
            } catch { /* the choice just won't be remembered */ }
        },
        // Accepts a plain string or {en, ja}
        t(text) {
            return typeof text === 'string' ? text : text[this.lang]
        },
    }
})

export default useLanguageStore
