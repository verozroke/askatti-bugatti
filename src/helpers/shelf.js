import { ref } from 'vue';

export const shelf = ref([])
export const photos = ref([])
export const backgrounds = ref([])
export const ready = ref(false)
export const image = (path) => `/api/image?f=${path}`

let loading

// Asked for once per visit; a failed try can be repeated
export const loadShelf = () => {
    loading ??= fetch('/api/shelf')
        .then(response => {
            if (!response.ok) throw new Error(response.status)
            return response.json()
        })
        .then(data => {
            shelf.value = data.shelf
            photos.value = data.photos
            backgrounds.value = data.backgrounds ?? []
        })
        .catch(() => { loading = undefined })
        .finally(() => { ready.value = true })
    return loading
}
