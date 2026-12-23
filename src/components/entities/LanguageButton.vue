<template>
    <button @click="language.toggle" class="theme language" :aria-label="language.lang === 'en' ? '日本語' : 'English'">
        {{ language.lang === 'en' ? 'あ' : 'A' }}
    </button>
</template>

<script setup>
import useLanguageStore from '../../stores/LanguageStore';

const language = useLanguageStore()
document.documentElement.lang = language.lang
</script>

<style lang="scss" scoped>
.language {
	-webkit-tap-highlight-color: transparent;
	width: 50px;
	height: 50px;
	padding: 0;
	margin: 14px;
	border-radius: 50%;
	display: flex;
	justify-content: center;
	align-items: center;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-weight: 700;
	font-size: 22px;
	transition: .4s;
	z-index: 5;
}
</style>
