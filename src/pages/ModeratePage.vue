<template>
    <main class="moderate">
        <h1>Моя визитка</h1>
        <p v-if="state === 'loading'">Загружаю…</p>
        <p v-else-if="state === 'closed'">Полка, снимки, песни и записи меняются по адресу, который открывается только с твоим входом в Vercel: <a :href="LOCKED_URL">открыть</a>.</p>
        <p v-else-if="state === 'failed'">Не получилось. Обнови страницу и попробуй ещё раз.</p>
        <template v-if="state === 'ready' || state === 'saving'">
            <SongManager/>
            <ShelfManager/>
            <FeedManager/>
            <h2>Гостевая книга, ждут решения: {{ pending.length }}</h2>
            <article v-for="entry in pending" :key="entry.id">
                <b>{{ entry.name }}</b> <time>{{ entry.date }}</time>
                <p>{{ entry.text }}</p>
                <button :disabled="state === 'saving'" @click="act(entry.id, 'approve')">Показать</button>
                <button :disabled="state === 'saving'" class="quiet" @click="act(entry.id, 'delete')">Удалить</button>
            </article>
            <h2>На сайте: {{ approved.length }}</h2>
            <article v-for="entry in approved" :key="entry.id">
                <b>{{ entry.name }}</b> <time>{{ entry.date }}</time>
                <p>{{ entry.text }}</p>
                <button :disabled="state === 'saving'" class="quiet" @click="act(entry.id, 'delete')">Удалить</button>
            </article>
        </template>
    </main>
</template>

<script setup>
import { ref } from 'vue';
import FeedManager from '../components/FeedManager.vue';
import ShelfManager from '../components/ShelfManager.vue';
import SongManager from '../components/SongManager.vue';

const LOCKED_URL = 'https://verozroke-verozrokes-projects.vercel.app/#/moderate'
const state = ref('loading')
const pending = ref([])
const approved = ref([])

const call = async (options) => {
    try {
        const response = await fetch('/api/moderate', options)
        if (response.status === 404) {
            state.value = 'closed'
            return
        }
        if (!response.ok) throw new Error(response.status)
        const data = await response.json()
        pending.value = data.pending
        approved.value = data.approved
        state.value = 'ready'
    } catch {
        state.value = 'failed'
    }
}

const act = (id, action) => {
    state.value = 'saving'
    return call({method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id, action})})
}

call()
</script>

<style lang="scss" scoped>
.moderate {
	align-self: start;
	width: min(560px, 100%);
	padding: 32px 20px;
	font-family: 'Nunito', sans-serif;
	font-size: 16px;
	line-height: 1.45;
	color: #222;
	& h1 {
		font-size: 26px;
		font-weight: 700;
	}
	& h2 {
		margin: 28px 0 10px;
		font-size: 18px;
		font-weight: 700;
	}
	& a {
		color: #0b7f80;
		text-decoration: underline;
	}
	& time {
		opacity: .55;
		font-size: 14px;
	}
}

article {
	padding: 14px 0;
	border-bottom: 1px solid #e4e4e4;
	overflow-wrap: anywhere;
	& button {
		height: 44px;
		margin: 10px 8px 0 0;
		padding: 0 18px;
		border-radius: 12px;
		background: #0b7f80;
		color: #fff;
		font-size: 15px;
		font-weight: 700;
	}
	& .quiet {
		background: #eee;
		color: #222;
	}
}
</style>
