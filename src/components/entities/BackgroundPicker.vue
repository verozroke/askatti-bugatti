<template>
    <div class="backgrounds">
        <button
            v-for="(id, index) in config.BACKGROUNDS"
            :key="id"
            :class="{'active': id === (background ?? theme)}"
            :aria-label="`${language.t({en: 'Background', ja: '背景'})} ${index + 1}`"
            @click="background = id === theme ? null : id"
        ><img :src="`${base}img/bg/thumbs/${id}.webp`" alt=""></button>
    </div>
</template>

<script setup>
import config from '../../params';
import { background, theme } from '../../helpers/theme';
import useLanguageStore from '../../stores/LanguageStore';

const language = useLanguageStore()
const base = import.meta.env.BASE_URL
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
