<template>
    <SheetWrapper :label="language.t({en: 'My shelf', ja: '好きなもの'})">
        <div class="shelf">
            <button
                v-for="item in config.SHELF"
                :key="item.id"
                class="shelf__item"
                :class="{'active': item.id === selected.id}"
                :aria-label="language.t(item.name)"
                @click="selected = item"
            >
                <span>{{ language.t(item.name) }}</span>
                <img :src="item.cover" alt="" referrerpolicy="no-referrer" @error="$event.target.remove()">
            </button>
        </div>
        <div class="about">
            <a :href="selected.link" target="_blank" rel="noopener">{{ language.t(selected.name) }}</a>
            <span>{{ language.t(selected.about) }}</span>
            <p v-if="selected.note">{{ language.t(selected.note) }}</p>
        </div>

        <template v-if="config.SONG">
            <h3>{{ language.t({en: 'Song of the week', ja: '今週の一曲'}) }}</h3>
            <a class="song" :href="config.SONG.link" target="_blank" rel="noopener">
                <img :src="config.SONG.cover" alt="" referrerpolicy="no-referrer" @error="$event.target.remove()">
                <span>
                    <b>{{ language.t(config.SONG.name) }}</b>
                    {{ language.t(config.SONG.artist) }}
                </span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h9v9M16 4 4 16"/></svg>
            </a>
        </template>

        <template v-if="config.PHOTOS.length">
            <h3>{{ language.t({en: 'Snapshots', ja: '写真'}) }}</h3>
            <div class="photos">
                <figure v-for="(photo, index) in config.PHOTOS" :key="photo.src">
                    <a :href="photo.src" target="_blank">
                        <img :src="photo.src" :width="photo.width" :height="photo.height" :alt="photo.caption ? language.t(photo.caption) : `${language.t({en: 'Snapshot', ja: '写真'})} ${index + 1}`" loading="lazy">
                    </a>
                    <figcaption v-if="photo.caption">{{ language.t(photo.caption) }}</figcaption>
                </figure>
            </div>
        </template>
    </SheetWrapper>
</template>

<script setup>
import { ref } from 'vue';
import SheetWrapper from './layouts/SheetWrapper.vue';
import config from '../params';
import useLanguageStore from '../stores/LanguageStore';

const language = useLanguageStore()
const selected = ref(config.SHELF[0])
</script>

<style lang="scss" scoped>
.shelf {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 10px;
	&__item {
		-webkit-tap-highlight-color: transparent;
		position: relative;
		aspect-ratio: 2 / 3;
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
	margin-top: 14px;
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

.song {
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 10px;
	border-radius: 16px;
	background: var(--soft);
	color: inherit;
	& img {
		width: 64px;
		height: 64px;
		border-radius: 10px;
	}
	& span {
		flex: 1;
	}
	& b {
		display: block;
		font-size: 17px;
	}
	& svg {
		margin-right: 8px;
		opacity: .6;
	}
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
	& figcaption {
		margin: 8px 0 -20px;
		text-align: center;
		font-size: 14px;
	}
}
</style>
