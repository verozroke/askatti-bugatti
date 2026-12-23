<template>
    <div class="clock">{{ time.clock }} {{ language.t({en: 'Astana', ja: 'アスタナ'}) }} · {{ time.greeting }}</div>
</template>

<script setup>
import { onUnmounted, ref } from 'vue';
import useLanguageStore from '../../stores/LanguageStore';

const language = useLanguageStore()

const read = () => {
    const now = new Date()
    const hour = (now.getUTCHours() + 5) % 24
    const two = (number) => String(number).padStart(2, '0')
    let greeting = 'こんばんは'
    if (hour >= 5 && hour < 11) greeting = 'おはよう'
    else if (hour >= 11 && hour < 18) greeting = 'こんにちは'
    return {clock: `${two(hour)}:${two(now.getUTCMinutes())}`, greeting}
}

const time = ref(read())
const timer = setInterval(() => { time.value = read() }, 5000)
onUnmounted(() => clearInterval(timer))
</script>

<style lang="scss" scoped>
.clock {
	margin-top: .9em;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-weight: 400;
	font-size: 13px;
	letter-spacing: .05em;
}
</style>
