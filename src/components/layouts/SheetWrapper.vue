<template>
    <!-- One root element, as in ShareButton -->
    <div class="more">
        <button class="more-button" @click="open">{{ label }}</button>
        <Teleport to="body">
            <dialog ref="dialog" class="sheet" :aria-label="label" @click.self="dialog.close()">
                <div class="sheet__body">
                    <div class="sheet__head">
                        <h2>{{ label }}</h2>
                        <button class="sheet__close" @click="dialog.close()" :aria-label="language.t({en: 'Close', ja: '閉じる'})">
                            <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="4" x2="16" y2="16"/><line x1="16" y1="4" x2="4" y2="16"/></svg>
                        </button>
                    </div>
                    <slot v-if="wasOpened"/>
                </div>
            </dialog>
        </Teleport>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import useLanguageStore from '../../stores/LanguageStore';

defineProps({label: String})
const emit = defineEmits(['open'])

const language = useLanguageStore()
const dialog = ref(null)
// Nothing inside is loaded until the first opening
const wasOpened = ref(false)

const open = () => {
    wasOpened.value = true
    dialog.value.showModal()
    emit('open')
}
</script>

<style lang="scss" scoped>
.more-button {
	-webkit-tap-highlight-color: transparent;
	padding: 10px 4px;
	background: none;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-size: 14px;
	text-decoration: underline;
	text-decoration-color: currentColor;
	text-decoration-thickness: 1px;
	text-underline-offset: 5px;
}

.sheet {
	width: min(440px, 100%);
	max-width: none;
	max-height: min(86vh, 760px);
	margin: auto;
	border-radius: 28px;
	overflow: auto;
	scrollbar-width: thin;
	scrollbar-color: rgba(128, 128, 128, .5) transparent;
	overscroll-behavior: contain;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-size: 15px;
	line-height: 1.4;
	&::backdrop {
		background: rgba(0, 0, 0, .45);
	}
	&[open] {
		animation: rise .28s ease-out;
	}
	&__body {
		padding: 22px 24px 28px;
	}
	&__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 18px;
		& h2 {
			font-size: 20px;
			font-weight: 700;
		}
	}
	&__close {
		width: 38px;
		height: 38px;
		margin-right: -8px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		background: var(--soft);
		color: inherit;
	}
}

@media only screen and (max-width: 767px) {
	.sheet {
		width: 100%;
		margin: auto auto 0;
		border-radius: 28px 28px 0 0;
	}
}

@keyframes rise {
	from {
		opacity: 0;
		transform: translateY(40px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.sheet[open] {
		animation: none;
	}
}
</style>
