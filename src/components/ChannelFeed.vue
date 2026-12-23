<template>
    <section class="feed" :aria-label="config.CHANNEL.name">
        <header>
            <button ref="back" class="round" :aria-label="language.t({en: 'Back to the card', ja: 'カードに戻る'})" @click="emit('close')">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11H4M10 5l-6 6 6 6"/></svg>
            </button>
            <h2>{{ config.CHANNEL.name }}</h2>
            <a :href="config.CHANNEL.link" target="_blank" rel="noopener">{{ config.CHANNEL.handle }}</a>
        </header>
        <div class="columns">
            <div v-for="(column, index) in columns" :key="index">
                <RouterLink
                    v-for="photo in column"
                    :key="photo.id"
                    :to="`/channel/${photo.id}`"
                    :aria-label="photo.text || language.t({en: `Photo, ${date(photo.date)}`, ja: `写真、${date(photo.date)}`})"
                    :style="{aspectRatio: photo.ratio ?? 1}"
                >
                    <img
                        :src="`/api/feed?image=${photo.id}&w=480`"
                        :srcset="`/api/feed?image=${photo.id}&w=480 480w, /api/feed?image=${photo.id} 800w`"
                        sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 340px"
                        alt=""
                        loading="lazy"
                        decoding="async"
                    >
                </RouterLink>
            </div>
        </div>
        <div ref="end" class="end">
            <span v-if="state === 'loading'" class="spinner" role="status" :aria-label="language.t({en: 'Loading', ja: '読み込み中'})"/>
            <button v-else-if="state === 'failed'" @click="load">{{ language.t({en: 'Didn\'t load. Try again', ja: 'もう一度読み込む'}) }}</button>
        </div>
        <ChannelPhoto
            v-if="opened"
            :photo="opened"
            :date="date(opened.date)"
            :has-previous="position > 0"
            :has-next="position >= 0 && position < photos.length - 1"
            @step="step"
            @close="closePhoto"
        />
    </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ChannelPhoto from './ChannelPhoto.vue';
import config from '../params';
import useLanguageStore from '../stores/LanguageStore';

const emit = defineEmits(['close'])
const language = useLanguageStore()
const route = useRoute()
const router = useRouter()
const photos = ref([])
const state = ref('idle')
const back = ref(null)
const end = ref(null)
let before = ''
let observer

const date = (text) => (text ? new Date(text).toLocaleDateString(language.lang === 'ja' ? 'ja-JP' : 'en-GB', {day: 'numeric', month: 'long', timeZone: 'Asia/Almaty'}) : '')

// Two columns on a phone, up to four on a wide screen. Each photo goes to the shortest one.
const queries = ['(min-width: 768px)', '(min-width: 1200px)'].map(query => window.matchMedia(query))
const count = ref(0)
const measure = () => { count.value = 2 + queries.filter(query => query.matches).length }
measure()
const columns = computed(() => {
    const lists = Array.from({length: count.value}, () => [])
    const heights = lists.map(() => 0)
    for (const photo of photos.value) {
        const shortest = heights.indexOf(Math.min(...heights))
        lists[shortest].push(photo)
        heights[shortest] += 1 / (photo.ratio ?? 1)
    }
    return lists
})

// An opened photo has an address of its own, so Back closes it
const position = computed(() => photos.value.findIndex(photo => photo.id === Number(route.params.photo)))
const opened = computed(() => (route.params.photo ? photos.value[position.value] ?? {id: Number(route.params.photo)} : null))
const step = (by) => {
    const next = photos.value[position.value + by]
    if (next) router.replace(`/channel/${next.id}`)
    if (position.value + by >= photos.value.length - 4) load()
}
const closePhoto = () => (window.history.state?.back ? router.back() : router.replace('/channel'))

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
        // Reported again only after it leaves the view, so look anew
        observer?.unobserve(end.value)
        if (!isLast) observer?.observe(end.value)
    } catch {
        state.value = 'failed'
    }
}

const onKey = (event) => {
    if (event.key === 'Escape' && !opened.value) emit('close')
}

onMounted(() => {
    back.value.focus({preventScroll: true})
    window.addEventListener('keydown', onKey)
    queries.forEach(query => query.addEventListener('change', measure))
    observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && state.value === 'idle') load()
    }, {rootMargin: '1200px'})
    observer.observe(end.value)
})

onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    queries.forEach(query => query.removeEventListener('change', measure))
    observer?.disconnect()
    observer = undefined
})
</script>

<style lang="scss" scoped>
.feed {
	--gap: 6px;
	width: 100%;
	min-height: 100vh;
	padding: 0 var(--gap) var(--gap);
}

header, .columns {
	width: 100%;
	max-width: 1400px;
	margin: 0 auto;
}

header {
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 14px 10px;
	& h2 {
		flex: 1;
		font-size: 24px;
		font-weight: 700;
	}
	& a {
		padding: 10px 0;
		font-size: 15px;
		opacity: .75;
	}
}

button, a {
	-webkit-tap-highlight-color: transparent;
	color: inherit;
}

.round {
	display: grid;
	place-items: center;
	width: 46px;
	height: 46px;
	border-radius: 50%;
	background: rgba(128, 128, 128, .22);
}

.columns {
	display: flex;
	gap: var(--gap);
	& > div {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--gap);
	}
	& a {
		display: block;
		border-radius: 10px;
		overflow: hidden;
		background: rgba(128, 128, 128, .2);
	}
	& img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform .4s ease-out;
	}
}

.end {
	display: grid;
	place-items: center;
	min-height: 70px;
	& button {
		height: 44px;
		padding: 0 16px;
		background: none;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
}

.spinner {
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

@media only screen and (min-width: 768px) {
	.feed {
		--gap: 12px;
		padding: 0 24px 24px;
	}
	header {
		padding: 20px 0;
	}
	.columns a {
		border-radius: 14px;
	}
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
	.columns a:hover img {
		transform: scale(1.03);
	}
}

@media (prefers-reduced-motion: reduce) {
	.spinner {
		animation-duration: 3s;
	}
}
</style>
