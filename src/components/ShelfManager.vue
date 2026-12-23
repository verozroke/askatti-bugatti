<template>
    <section>
        <h2>Полка любимого</h2>
        <div class="tabs">
            <button v-for="(label, key) in {anime: 'Аниме', game: 'Игры'}" :key="key" :class="{quiet: source !== key}" @click="source = key; found = []">{{ label }}</button>
        </div>
        <form @submit.prevent="search">
            <input v-model="query" type="search" placeholder="Название" aria-label="Название" required maxlength="100">
            <button :disabled="busy">Найти</button>
        </form>
        <p v-if="message" role="status">{{ message }}</p>
        <article v-for="item in found" :key="`${item.source}-${item.id}`">
            <img :src="item.cover" alt="" referrerpolicy="no-referrer"><span><b>{{ item.name }}</b>{{ item.about }}</span>
            <button :disabled="busy" @click="addTitle(item)">Добавить</button>
        </article>

        <h3>На полке: {{ shelf.length }}</h3>
        <article v-for="(item, index) in shelf" :key="item.id">
            <img :src="image(item.cover)" alt="" loading="lazy">
            <span>
                <b>{{ item.name.en ?? item.name }}</b>
                <input class="note" :value="item.note.en ?? item.note" maxlength="200" placeholder="Твоя фраза, видна всем" aria-label="Твоя фраза" @change="act({action: 'note', id: item.id, note: $event.target.value}, 'Фраза сохранена.')">
            </span>
            <button :disabled="busy || !index" class="quiet small" aria-label="Выше" @click="act({action: 'move', list: 'shelf', id: item.id, by: -1})">↑</button>
            <button :disabled="busy" class="quiet small" aria-label="Удалить" @click="remove('shelf', item.id)">✕</button>
        </article>

        <h2>Снимки: {{ photos.length }}</h2>
        <label class="upload">
            Загрузить с телефона
            <input type="file" accept="image/*" multiple :disabled="busy" @change="upload">
        </label>
        <button :disabled="busy" class="quiet" @click="openChannel()">Из моего канала</button>
        <p v-if="message" role="status">{{ message }}</p>
        <template v-if="channel.length">
            <h3>Канал: нажми «Добавить» под нужным</h3>
            <div class="grid">
                <figure v-for="photo in channel" :key="photo.src">
                    <img :src="photo.src" alt="" loading="lazy" referrerpolicy="no-referrer">
                    <div><button :disabled="busy || added.has(photo.src)" class="wide" @click="addPhoto(photo)">{{ added.has(photo.src) ? 'На сайте' : 'Добавить' }}</button></div>
                </figure>
            </div>
            <button v-if="before" :disabled="busy" class="quiet" @click="openChannel(before)">Показать ещё</button>
            <button class="quiet" @click="channel = []">Закрыть канал</button>
            <h3>Сейчас на сайте</h3>
        </template>
        <div class="grid">
            <figure v-for="(photo, index) in photos" :key="photo.id">
                <img :src="image(photo.small)" alt="" loading="lazy">
                <div>
                    <button :disabled="busy || !index" class="quiet small" aria-label="Раньше" @click="act({action: 'move', list: 'photos', id: photo.id, by: -1})">←</button>
                    <button :disabled="busy || index === photos.length - 1" class="quiet small" aria-label="Позже" @click="act({action: 'move', list: 'photos', id: photo.id, by: 1})">→</button>
                    <button :disabled="busy" class="quiet small" aria-label="Удалить" @click="remove('photos', photo.id)">✕</button>
                </div>
            </figure>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import useAdmin from '../helpers/admin';
import { image } from '../helpers/shelf';

const { busy, message, call, post } = useAdmin()
const shelf = ref([])
const photos = ref([])
const source = ref('anime')
const query = ref('')
const found = ref([])
const channel = ref([])
const before = ref(null)
const added = ref(new Set())

const show = (data, done) => {
    if (!data) return false
    shelf.value = data.shelf
    photos.value = data.photos
    if (done) message.value = done
    return true
}

const act = async (body, done) => show(await post('/api/shelf', body), done)

const remove = (list, id) => {
    if (confirm('Удалить насовсем?')) act({action: 'delete', list, id}, 'Удалено.')
}

const search = async () => {
    const data = await call(`/api/shelf?${new URLSearchParams({source: source.value, q: query.value})}`)
    if (!data) return
    found.value = data.found
    if (!data.found.length) message.value = 'Ничего не нашлось. Попробуй название на английском.'
}

const addTitle = async ({source, id}) => {
    if (await act({action: 'add-title', source, id}, 'Готово. На сайте появится в течение пары минут.')) {
        found.value = []
        query.value = ''
    }
}

const openChannel = async (from = '') => {
    const data = await call(`/api/shelf?channel=${from}`)
    if (!data) return
    channel.value = from ? [...channel.value, ...data.photos] : data.photos
    before.value = data.before
    if (!channel.value.length) message.value = 'В последних постах канала фото нет.'
}

const addPhoto = async ({link, src}) => {
    if (await act({action: 'add-from-channel', link, src}, 'Фото добавлено.')) added.value.add(src)
}

// Made smaller on the phone: quicker to send, and the location stays out
const shrink = async (file) => {
    const picture = await createImageBitmap(file)
    const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(picture.width * scale)
    canvas.height = Math.round(picture.height * scale)
    canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height)
    return new Promise((resolve, reject) => canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('empty'))), 'image/jpeg', .9))
}

const upload = async ({target}) => {
    const files = [...target.files]
    target.value = ''
    let sent = 0
    for (const file of files) {
        const body = await shrink(file).catch(() => null)
        if (!body) {
            message.value = `Не смог открыть «${file.name}», попробуй JPEG или PNG.`
            return
        }
        if (!show(await call('/api/shelf', {method: 'POST', headers: {'Content-Type': 'image/jpeg'}, body}))) return
        sent++
        message.value = `Загружено: ${sent} из ${files.length}`
    }
}

call('/api/shelf').then(data => show(data))
</script>

<style lang="scss" scoped src="../styles/admin.scss"></style>
