<template>
    <Teleport to="body">
        <dialog
            ref="dialog"
            class="photo"
            :aria-label="photo.text || date || String(photo.id)"
            @cancel.prevent="emit('close')"
            @keydown.left="hasPrevious && emit('step', -1)"
            @keydown.right="hasNext && emit('step', 1)"
            @touchstart.passive="onTouchStart"
            @touchend.passive="onTouchEnd"
            @click="onClick"
        >
            <img :key="photo.id" :src="`/api/feed?image=${photo.id}`" :alt="photo.text ?? ''">
            <footer>
                <p v-if="photo.text">{{ photo.text }}</p>
                <time v-if="date" :datetime="photo.date">{{ date }}</time>
                <a :href="`${config.CHANNEL.link}/${photo.id}`" target="_blank" rel="noopener">{{ language.t({en: 'Open in Telegram', ja: 'テレグラムで開く'}) }}</a>
            </footer>
            <button class="close" :aria-label="language.t({en: 'Close', ja: '閉じる'})" @click="emit('close')">
                <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l12 12M16 4 4 16"/></svg>
            </button>
            <button v-if="hasPrevious" class="side side--left" :aria-label="language.t({en: 'Previous photo', ja: '前の写真'})" @click="emit('step', -1)">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l-7 7 7 7"/></svg>
            </button>
            <button v-if="hasNext" class="side side--right" :aria-label="language.t({en: 'Next photo', ja: '次の写真'})" @click="emit('step', 1)">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4l7 7-7 7"/></svg>
            </button>
        </dialog>
    </Teleport>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import config from '../params';
import useLanguageStore from '../stores/LanguageStore';

const props = defineProps({photo: Object, date: String, hasPrevious: Boolean, hasNext: Boolean})
const emit = defineEmits(['step', 'close'])
const language = useLanguageStore()
const dialog = ref(null)

onMounted(() => {
    dialog.value.showModal()
    document.documentElement.style.overflow = 'hidden'
})
onUnmounted(() => { document.documentElement.style.overflow = '' })

// The empty space around the photo closes it
const onClick = ({target}) => {
    if (target === dialog.value) emit('close')
}

let start = null
const onTouchStart = ({touches}) => {
    start = touches.length === 1 ? {x: touches[0].clientX, y: touches[0].clientY} : null
}
const onTouchEnd = ({changedTouches}) => {
    if (!start) return
    const x = changedTouches[0].clientX - start.x
    const y = changedTouches[0].clientY - start.y
    start = null
    if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return
    if (x > 0 && props.hasPrevious) emit('step', -1)
    if (x < 0 && props.hasNext) emit('step', 1)
}
</script>

<style lang="scss" scoped>
.photo {
	position: fixed;
	inset: 0;
	width: 100%;
	height: 100%;
	max-width: none;
	max-height: none;
	background: rgba(12, 12, 15, .95);
	color: #f2f2f5;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-size: 15px;
	touch-action: pan-y pinch-zoom;
	&[open] {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 14px;
	}
	& > img {
		display: block;
		min-height: 0;
		max-width: min(100%, 1100px);
		max-height: calc(100% - 130px);
		object-fit: contain;
		animation: show .2s ease-out;
	}
}

footer {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 4px 16px;
	padding: 0 20px;
	text-align: center;
	& p {
		width: 100%;
		max-height: 6em;
		line-height: 1.5;
		overflow-y: auto;
		scrollbar-width: none;
		white-space: pre-line;
	}
	& time {
		opacity: .7;
	}
	& a {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
}

button {
	-webkit-tap-highlight-color: transparent;
	position: absolute;
	display: grid;
	place-items: center;
	width: 46px;
	height: 46px;
	border-radius: 50%;
	background: rgba(60, 60, 68, .7);
	color: #fff;
}

.close {
	top: 14px;
	right: 14px;
}

.side {
	top: 50%;
	margin-top: -23px;
	&--left {
		left: 18px;
	}
	&--right {
		right: 18px;
	}
}

// On a phone a swipe does it
@media (hover: none) {
	.side {
		display: none;
	}
}

@keyframes show {
	from {
		opacity: 0;
	}
}
</style>
