<template>
    <button @click="dialog.showModal()" class="theme language share" :aria-label="language.t({en: 'Share', ja: 'シェア'})">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.7" y1="10.5" x2="15.3" y2="6.5"/><line x1="8.7" y1="13.5" x2="15.3" y2="17.5"/>
        </svg>
    </button>
    <Teleport to="body">
        <dialog ref="dialog" class="share-dialog" @click="closeOutside">
            <div class="share-dialog__body">
                <img :src="qr" :alt="language.t({en: 'QR code of this page', ja: 'このページのQRコード'})">
                <button v-if="canShare" @click="share">{{ language.t({en: 'Send', ja: '送る'}) }}</button>
                <button @click="copy">{{ copied ? language.t({en: 'Copied', ja: 'コピーしました'}) : language.t({en: 'Copy link', ja: 'リンクをコピー'}) }}</button>
                <button @click="dialog.close()" class="share-dialog__close">{{ language.t({en: 'Close', ja: '閉じる'}) }}</button>
            </div>
        </dialog>
    </Teleport>
</template>

<script setup>
import { ref } from 'vue';
import config from '../../params';
import useLanguageStore from '../../stores/LanguageStore';

const language = useLanguageStore()
const dialog = ref(null)
const copied = ref(false)
const qr = '/askatti-bugatti/img/qr.svg'
const canShare = Boolean(navigator.share)

const share = async () => {
    try {
        await navigator.share({title: 'Takayev Askhat', url: config.SITE_URL})
    } catch { /* closed without sending */ }
}

const copy = async () => {
    try {
        await navigator.clipboard.writeText(config.SITE_URL)
        copied.value = true
        setTimeout(() => { copied.value = false }, 2000)
    } catch { /* the browser refused */ }
}

const closeOutside = (event) => {
    if (event.target === dialog.value) dialog.value.close()
}
</script>

<style lang="scss" scoped>
.share {
	-webkit-tap-highlight-color: transparent;
	width: 50px;
	height: 50px;
	padding: 0;
	margin: 14px;
	border-radius: 50%;
	display: flex;
	justify-content: center;
	align-items: center;
	transition: .4s;
	z-index: 5;
}

.share-dialog {
	margin: auto;
	width: min(300px, calc(100vw - 32px));
	border-radius: 2em;
	background: #fff;
	color: #222;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	&::backdrop {
		background: rgba(0, 0, 0, .55);
	}
	&[open] {
		animation: appear .3s ease-out;
	}
	&__body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 22px;
		& img {
			width: 100%;
			height: auto;
		}
		& button {
			height: 46px;
			border-radius: 14px;
			font-size: 15px;
			background: #222;
			color: #fff;
		}
		& .share-dialog__close {
			background: transparent;
			color: #555;
		}
	}
}

@keyframes appear {
	from {
		opacity: 0;
		transform: translateY(16px) scale(.96);
	}
}

@media (prefers-reduced-motion: reduce) {
	.share-dialog[open] {
		animation: none;
	}
}
</style>
