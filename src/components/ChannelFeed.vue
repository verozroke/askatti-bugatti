<template>
    <section class="feed card" :aria-label="config.CHANNEL.name">
        <header>
            <button ref="back" :aria-label="language.t({en: 'Back to the card', ja: 'カードに戻る'})" @click="emit('close')">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11H4M10 5l-6 6 6 6"/></svg>
            </button>
            <h2 class="profile__nickname">{{ config.CHANNEL.name }}</h2>
            <a :href="config.CHANNEL.link" target="_blank" rel="noopener">{{ config.CHANNEL.handle }}</a>
        </header>
        <div ref="list" class="feed__list" tabindex="-1">
            <article v-for="photo in photos" :key="photo.id">
                <a :href="`${config.CHANNEL.link}/${photo.id}`" target="_blank" rel="noopener">
                    <img
                        :src="`/api/feed?image=${photo.id}`"
                        :alt="photo.text || language.t({en: `Photo, ${date(photo.date)}`, ja: `写真、${date(photo.date)}`})"
                        :style="{aspectRatio: photo.ratio ?? 'auto'}"
                        loading="lazy"
                        decoding="async"
                    >
                </a>
                <p v-if="photo.text">{{ photo.text }}</p>
                <time :datetime="photo.date">{{ date(photo.date) }}</time>
            </article>
            <div ref="end" class="feed__end">
                <span v-if="state === 'loading'" class="feed__spinner" role="status" :aria-label="language.t({en: 'Loading', ja: '読み込み中'})"/>
                <button v-else-if="state === 'failed'" @click="load">{{ language.t({en: 'Didn\'t load. Try again', ja: 'もう一度読み込む'}) }}</button>
            </div>
        </div>
    </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import config from '../params';
import useLanguageStore from '../stores/LanguageStore';

const emit = defineEmits(['close'])
const language = useLanguageStore()
const photos = ref([])
const state = ref('idle')
const back = ref(null)
const list = ref(null)
const end = ref(null)
let before = ''
let observer

const date = (text) => (text ? new Date(text).toLocaleDateString(language.lang === 'ja' ? 'ja-JP' : 'en-GB', {day: 'numeric', month: 'long', timeZone: 'Asia/Almaty'}) : '')

const load = async () => {
    if (state.value === 'loading' || state.value === 'done') return
    state.value = 'loading'
    try {
        const response = await fetch(`/api/feed${before && `?before=${before}`}`)
        if (!response.ok) throw new Error(response.status)
        const data = await response.json()
        const known = new Set(photos.value.map(photo => photo.id))
        photos.value.push(...data.photos.filter(photo => !known.has(photo.id)))
        // The end is reached when there is nothing older to ask for
        const isLast = !data.before || data.before === before
        before = data.before
        state.value = isLast ? 'done' : 'idle'
        // Seen again only when it leaves the view and comes back, so look anew
        observer?.unobserve(end.value)
        if (!isLast) observer?.observe(end.value)
    } catch {
        state.value = 'failed'
    }
}

const onKey = (event) => {
    if (event.key === 'Escape') emit('close')
}

onMounted(() => {
    back.value.focus({preventScroll: true})
    window.addEventListener('keydown', onKey)
    observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && state.value === 'idle') load()
    }, {root: list.value, rootMargin: '800px'})
    observer.observe(end.value)
})

onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    observer?.disconnect()
    observer = undefined
})
</script>

<style lang="scss" scoped>
.feed {
	display: flex;
	flex-direction: column;
	width: min(460px, 100vw - 24px);
	height: calc(100vh - 80px);
	height: calc(100dvh - 80px);
	border-radius: 24px;
	overflow: hidden;
	-webkit-backdrop-filter: blur(18px) saturate(1.3);
	backdrop-filter: blur(18px) saturate(1.3);
}

header {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 10px 18px 10px 10px;
	& button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: rgba(128, 128, 128, .22);
	}
	& h2 {
		flex: 1;
		font-size: 20px;
		font-weight: 700;
	}
	& a {
		font-size: 14px;
		opacity: .75;
	}
}

button, header a {
	-webkit-tap-highlight-color: transparent;
	color: inherit;
	cursor: pointer;
}

.feed__list {
	flex: 1;
	overflow-y: auto;
	overscroll-behavior: contain;
	scrollbar-width: thin;
	scrollbar-color: rgba(128, 128, 128, .5) transparent;
	outline: none;
}

article {
	padding-bottom: 22px;
	& a {
		display: block;
	}
	& img {
		display: block;
		width: 100%;
		min-height: 120px;
		object-fit: cover;
		background: rgba(128, 128, 128, .2);
	}
	& p {
		padding: 10px 18px 0;
		white-space: pre-line;
		overflow-wrap: anywhere;
	}
	& time {
		display: block;
		padding: 6px 18px 0;
		font-size: 13px;
		opacity: .65;
	}
}

.feed__end {
	display: grid;
	place-items: center;
	min-height: 60px;
	& button {
		height: 44px;
		padding: 0 16px;
		background: none;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
}

.feed__spinner {
	width: 26px;
	height: 26px;
	border: 2px solid currentColor;
	border-right-color: transparent;
	border-radius: 50%;
	animation: turn .8s linear infinite;
}

@keyframes turn {
	to {
		transform: rotate(360deg);
	}
}

@media only screen and (max-width: 767px) {
	.feed {
		height: calc(100vh - 96px);
		height: calc(100dvh - 96px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.feed__spinner {
		animation-duration: 3s;
	}
}
</style>
