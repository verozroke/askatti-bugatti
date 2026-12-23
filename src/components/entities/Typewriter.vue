<template>
    <span class="typewriter" :aria-label="words[0]"><span aria-hidden="true">{{ shown }}<i class="typewriter__cursor"></i></span></span>
</template>

<script setup>
import { onUnmounted, ref, watch } from 'vue';
import { reducedMotion } from '../../helpers/theme';

const props = defineProps({
    words: Array,
})

const shown = ref('')
let timer = 0

const start = () => {
    clearTimeout(timer)
    if (reducedMotion()) {
        shown.value = props.words[0]
        return
    }
    let word = 0
    let length = 0
    let erasing = false
    const step = () => {
        const text = props.words[word]
        length += erasing ? -1 : 1
        shown.value = text.slice(0, length)
        let delay = erasing ? 35 : 80
        if (!erasing && length === text.length) {
            erasing = true
            delay = 2200
        } else if (erasing && length === 0) {
            erasing = false
            word = (word + 1) % props.words.length
            delay = 350
        }
        timer = setTimeout(step, delay)
    }
    step()
}

watch(() => props.words, start, {immediate: true})
onUnmounted(() => clearTimeout(timer))
</script>

<style lang="scss" scoped>
.typewriter {
	display: block;
	height: 1.3em;
	line-height: 1.3em;
	white-space: nowrap;
	&__cursor {
		display: inline-block;
		width: 1px;
		height: 1em;
		margin-left: 2px;
		vertical-align: -.12em;
		background: currentColor;
		animation: blink 1s steps(1) infinite;
	}
}

@keyframes blink {
	50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
	.typewriter__cursor {
		display: none;
	}
}
</style>
