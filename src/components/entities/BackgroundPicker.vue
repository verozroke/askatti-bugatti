<template>
    <div class="backgrounds">
        <button
            v-for="(item, index) in items"
            :key="item.id"
            :class="{'active': item.id === active}"
            :aria-label="`${language.t({en: 'Background', ja: '背景'})} ${index + 1}`"
            @click="pick(item)"
        ><img :src="item.small" alt=""></button>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import config from '../../params';
import { background, theme } from '../../helpers/theme';
import { backgrounds, image } from '../../helpers/shelf';
import useLanguageStore from '../../stores/LanguageStore';

const language = useLanguageStore()
const base = import.meta.env.BASE_URL
const items = computed(() => [
    ...config.BACKGROUNDS.map(id => ({id, small: `${base}img/bg/thumbs/${id}.webp`, full: `${base}img/bg/${id}.webp`})),
    ...backgrounds.value.map(item => ({id: item.id, small: image(item.small), full: image(item.full)})),
])
const active = computed(() => items.value.find(item => item.full === background.value)?.id ?? theme.value)

let wanted
const pick = async (item) => {
    wanted = item.id
    const picture = new Image()
    picture.src = item.full
    // The old background stays until the new one is here
    await picture.decode().catch(() => {})
    if (wanted === item.id) background.value = item.id === theme.value ? null : item.full
}
</script>

<style lang="scss" scoped>
.backgrounds {
	position: absolute;
	right: 12px;
	bottom: 10px;
	display: flex;
	gap: 8px;
	z-index: 1;
	& button {
		-webkit-tap-highlight-color: transparent;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		border: 2px solid rgba(255, 255, 255, .5);
		overflow: hidden;
		background: none;
		transition: .3s;
		&.active {
			border-color: #fff;
			box-shadow: 0 0 0 2px rgba(0, 0, 0, .45);
		}
	}
	& img {
		display: block;
		width: 100%;
		height: 100%;
	}
}
</style>
