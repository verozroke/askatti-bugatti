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

const query = ref('')
const found = ref([])
const songs = ref([])
const busy = ref(false)
const message = ref('')
const date = (since) => new Date(since).toLocaleDateString('ru-RU', {day: 'numeric', month: 'long', timeZone: 'UTC'})

const call = async (url, options) => {
    busy.value = true
    message.value = ''
    try {
        const response = await fetch(url, options)
        if (!response.ok) throw new Error(response.status)
        return await response.json()
    } catch {
        message.value = 'Не получилось, попробуй ещё раз.'
        return null
    } finally {
        busy.value = false
    }
}

const search = async () => {
    const data = await call(`/api/songs?q=${encodeURIComponent(query.value)}`)
    if (!data) return
    found.value = data.found
    if (!data.found.length) message.value = 'Ничего не нашлось. Попробуй только название.'
}

const act = async (id, action) => {
    const data = await call('/api/songs', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id, action})})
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

<style lang="scss" scoped>
form {
	display: flex;
	gap: 8px;
}

input {
	flex: 1;
	min-width: 0;
	height: 46px;
	padding: 0 14px;
	border: 1px solid #ccc;
	border-radius: 12px;
	font-size: 16px;
}

h2, h3 {
	margin: 28px 0 10px;
	font-size: 18px;
	font-weight: 700;
}

h3 {
	font-size: 16px;
}

p {
	margin-top: 10px;
}

article {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 10px 0;
	border-bottom: 1px solid #e4e4e4;
	& img {
		width: 48px;
		height: 48px;
		border-radius: 8px;
	}
	& span {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}
	& b, & small {
		display: block;
	}
	& small {
		opacity: .6;
	}
}

button {
	height: 44px;
	padding: 0 16px;
	border-radius: 12px;
	background: #0b7f80;
	color: #fff;
	font-size: 15px;
	font-weight: 700;
	&.quiet {
		background: #eee;
		color: #222;
	}
	&:disabled {
		opacity: .6;
	}
}
</style>
