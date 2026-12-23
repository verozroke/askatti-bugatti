<template>
    <SheetWrapper :label="language.t({en: 'My shelf', ja: '好きなもの'})">
        <div class="shelf" :aria-busy="!ready">
            <i v-for="n in ready ? 0 : 4" :key="`empty-${n}`" class="shelf__item"/>
            <button
                v-for="item in shelf"
                :key="item.id"
                class="shelf__item"
                :class="{'active': item.id === selected?.id}"
                :aria-label="language.t(item.name)"
                @click="chosen = item.id"
            >
                <span>{{ language.t(item.name) }}</span>
                <img :src="image(item.cover)" alt="" loading="lazy" decoding="async" @error="$event.target.remove()">
            </button>
        </div>
        <div v-if="selected" class="about">
            <a :href="selected.link" target="_blank" rel="noopener">{{ language.t(selected.name) }}</a>
            <span>{{ language.t(selected.about) }}</span>
            <p v-if="selected.note">{{ language.t(selected.note) }}</p>
        </div>

        <SongBlock/>

        <template v-if="photos.length">
            <h3>{{ language.t({en: 'Snapshots', ja: '写真'}) }}</h3>
            <div class="photos">
                <figure v-for="(photo, index) in photos" :key="photo.id">
                    <a :href="photo.link ?? image(photo.full)" target="_blank" rel="noopener">
                        <img :src="image(photo.small)" :width="photo.width" :height="photo.height" :alt="`${language.t({en: 'Snapshot', ja: '写真'})} ${index + 1}`" loading="lazy" decoding="async">
                    </a>
                </figure>
            </div>
        </template>
    </SheetWrapper>
</template>

<script setup>
import { computed, ref } from 'vue';
import SheetWrapper from './layouts/SheetWrapper.vue';
import SongBlock from './SongBlock.vue';
import { image, loadShelf, photos, ready, shelf } from '../helpers/shelf';
import useLanguageStore from '../stores/LanguageStore';

const language = useLanguageStore()
const chosen = ref(null)
const selected = computed(() => shelf.value.find(item => item.id === chosen.value) ?? shelf.value[0])

loadShelf()
</script>

<style lang="scss" scoped>
.shelf {
	display: flex;
	gap: 10px;
	margin: -6px -24px 0;
	padding: 10px 24px 12px;
	overflow-x: auto;
	scroll-padding: 24px;
	scrollbar-width: thin;
	scrollbar-color: rgba(128, 128, 128, .5) transparent;
	&__item {
		-webkit-tap-highlight-color: transparent;
		position: relative;
		flex: none;
		width: 92px;
		height: 138px;
		border-radius: 10px;
		overflow: hidden;
		background: var(--soft);
		color: inherit;
		opacity: .6;
		transition: opacity .2s, transform .2s, box-shadow .2s;
		&.active {
			opacity: 1;
			transform: translateY(-4px);
			box-shadow: 0 0 0 2px var(--accent);
		}
		// Seen only when the cover doesn't load
		& span {
			display: block;
			padding: 6px;
			font-size: 11px;
		}
		& img {
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}
}

.about {
	min-height: 44px;
	margin-top: 6px;
	& a {
		display: block;
		font-size: 17px;
		font-weight: 700;
		color: var(--accent);
	}
	& span {
		opacity: .65;
	}
	& p {
		margin-top: 6px;
	}
}

h3 {
	margin: 24px 0 10px;
	font-size: 15px;
	font-weight: 700;
}

.photos {
	display: flex;
	gap: 14px;
	margin: 0 -24px;
	padding: 6px 24px 12px;
	overflow-x: auto;
	scrollbar-width: thin;
	scrollbar-color: rgba(128, 128, 128, .5) transparent;
	scroll-snap-type: x mandatory;
	scroll-padding: 24px;
	& figure {
		flex: none;
		padding: 10px 10px 30px;
		scroll-snap-align: start;
		background: #fff;
		color: #333;
		box-shadow: 0 6px 18px rgba(0, 0, 0, .18);
	}
	& img {
		display: block;
		// Nothing is cropped: each polaroid is as wide as its picture
		width: auto;
		height: 200px;
		background: #ececec;
	}
}
</style>
