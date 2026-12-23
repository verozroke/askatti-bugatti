<template>
    <template v-if="current">
        <h3>{{ language.t({en: 'Song of the week', ja: '今週の一曲'}) }}</h3>
        <a class="song" :href="current.link" target="_blank" rel="noopener">
            <img :src="current.cover" alt="" referrerpolicy="no-referrer" @error="$event.target.remove()">
            <span>
                <b>{{ language.t(current.name) }}</b>
                {{ language.t(current.artist) }}
            </span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h9v9M16 4 4 16"/></svg>
        </a>
        <details v-if="earlier.length">
            <summary>{{ language.t({en: 'Earlier songs', ja: 'これまでの曲'}) }} · {{ earlier.length }}</summary>
            <a v-for="song in earlier" :key="song.id" :href="song.link" target="_blank" rel="noopener">
                <img :src="song.cover" alt="" loading="lazy" referrerpolicy="no-referrer" @error="$event.target.remove()">
                <span><b>{{ song.name }}</b>{{ song.artist }}</span>
                <time>{{ date(song.since) }}</time>
            </a>
        </details>
    </template>
</template>

<script setup>
import { computed, ref } from 'vue';
import config from '../params';
import useLanguageStore from '../stores/LanguageStore';

const language = useLanguageStore()
const songs = ref([])
const current = computed(() => songs.value[0] ?? config.SONG)
const earlier = computed(() => songs.value.slice(1))
const date = (since) => new Date(since).toLocaleDateString(language.lang === 'ja' ? 'ja-JP' : 'en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'})

fetch('/api/songs')
    .then(response => (response.ok ? response.json() : {}))
    .then(data => { songs.value = data.songs ?? [] })
    .catch(() => { /* the song from the settings stays */ })
</script>

<style lang="scss" scoped>
h3 {
	margin: 24px 0 10px;
	font-size: 15px;
	font-weight: 700;
}

a {
	display: flex;
	align-items: center;
	gap: 14px;
	color: inherit;
}

span {
	flex: 1;
	min-width: 0;
	overflow-wrap: anywhere;
}

b {
	display: block;
}

.song {
	padding: 10px;
	border-radius: 16px;
	background: var(--soft);
	& img {
		width: 64px;
		height: 64px;
		border-radius: 10px;
	}
	& b {
		font-size: 17px;
	}
	& svg {
		margin-right: 8px;
		opacity: .6;
	}
}

details {
	margin-top: 6px;
	& summary {
		-webkit-tap-highlight-color: transparent;
		padding: 10px 2px;
		cursor: pointer;
		opacity: .75;
	}
	& a {
		padding: 7px 10px;
		font-size: 14px;
	}
	& img {
		width: 42px;
		height: 42px;
		border-radius: 8px;
	}
	& time {
		font-size: 13px;
		opacity: .6;
	}
}
</style>
