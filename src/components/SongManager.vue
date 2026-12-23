<template>
    <section>
        <h2>Песня недели</h2>
        <form @submit.prevent="search">
            <input v-model="query" type="search" placeholder="Исполнитель и название" aria-label="Исполнитель и название" required maxlength="100">
            <button :disabled="busy">Найти</button>
        </form>
        <p v-if="message">{{ message }}</p>
        <article v-for="song in found" :key="song.id">
            <img :src="song.cover" alt=""><span><b>{{ song.name }}</b>{{ song.artist }}</span>
            <button :disabled="busy" @click="act(song.id, 'set')">Поставить</button>
        </article>
        <h3 v-if="songs.length">История</h3>
        <article v-for="(song, index) in songs" :key="song.id">
            <img :src="song.cover" alt=""><span><b>{{ song.name }}</b>{{ song.artist }}<small>{{ index ? `с ${date(song.since)}` : 'сейчас на сайте' }}</small></span>
            <button :disabled="busy" class="quiet" @click="act(song.id, 'delete')">Удалить</button>
        </article>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import useAdmin from '../helpers/admin';

const query = ref('')
const found = ref([])
const songs = ref([])
const { busy, message, call, post } = useAdmin()
const date = (since) => new Date(since).toLocaleDateString('ru-RU', {day: 'numeric', month: 'long', timeZone: 'UTC'})

const search = async () => {
    const data = await call(`/api/songs?q=${encodeURIComponent(query.value)}`)
    if (!data) return
    found.value = data.found
    if (!data.found.length) message.value = 'Ничего не нашлось. Попробуй только название.'
}

const act = async (id, action) => {
    const data = await post('/api/songs', {id, action})
    if (!data) return
    songs.value = data.songs
    if (action === 'set') {
        found.value = []
        query.value = ''
        message.value = 'Готово. На сайте песня сменится в течение пары минут.'
    }
}

call('/api/songs').then(data => { songs.value = data?.songs ?? [] })
</script>

<style lang="scss" scoped src="../styles/admin.scss"></style>
