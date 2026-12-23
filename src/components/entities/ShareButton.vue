<template>
    <!-- One root element: the position class from the page has to land on it -->
    <div class="share">
        <button @click="open" class="theme language share__button" :aria-label="language.t({en: 'Share', ja: 'シェア'})">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.7" y1="10.5" x2="15.3" y2="6.5"/><line x1="8.7" y1="13.5" x2="15.3" y2="17.5"/>
            </svg>
        </button>
        <Teleport to="body">
            <dialog ref="dialog" class="qr" :style="{'--from': color.from, '--to': color.to}">
                <div class="qr__page" @click.self="dialog.close()">
                    <button class="qr__close" @click="dialog.close()" :aria-label="language.t({en: 'Close', ja: '閉じる'})">
                        <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="4" x2="16" y2="16"/><line x1="16" y1="4" x2="4" y2="16"/></svg>
                    </button>

                    <div class="qr__card">
                        <img class="qr__avatar" :src="'./img/pfps/1.png'" alt="">
                        <svg class="qr__code" :viewBox="`0 0 ${QR_SIZE} ${QR_SIZE}`" role="img" :aria-label="language.t({en: 'QR code of this page', ja: 'このページのQRコード'})">
                            <defs>
                                <linearGradient id="qr-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" :x2="QR_SIZE" :y2="QR_SIZE">
                                    <stop offset="0" :stop-color="color.from"/>
                                    <stop offset="1" :stop-color="color.to"/>
                                </linearGradient>
                            </defs>
                            <path :d="QR_DOTS" fill="none" stroke="url(#qr-fill)" stroke-width=".9" stroke-linecap="round"/>
                            <g v-for="corner in corners" :key="corner.join()">
                                <rect :x="corner[0] + .5" :y="corner[1] + .5" width="6" height="6" rx="2" fill="none" stroke="url(#qr-fill)" stroke-width="1"/>
                                <rect :x="corner[0] + 2" :y="corner[1] + 2" width="3" height="3" rx="1" fill="url(#qr-fill)"/>
                            </g>
                        </svg>
                        <div class="qr__name">@VEROZROKE</div>
                    </div>

                    <div class="qr__sheet">
                        <div class="qr__colors">
                            <button
                                v-for="(item, index) in COLORS"
                                :key="item.from"
                                @click="selected = index"
                                :class="{'active': item === color}"
                                :style="{background: `linear-gradient(135deg, ${item.from}, ${item.to})`}"
                                :aria-label="`${language.t({en: 'Color', ja: '色'})} ${index + 1}`"
                            ></button>
                        </div>
                        <button v-if="canShare" class="qr__main" @click="share">{{ language.t({en: 'Share', ja: 'シェア'}) }}</button>
                        <button v-else class="qr__main" @click="copy">{{ copyLabel }}</button>
                        <div class="qr__row">
                            <button v-if="canShare" class="qr__second" @click="copy">{{ copyLabel }}</button>
                            <button v-if="canSave" class="qr__second" @click="save">{{ language.t({en: 'Save contact', ja: '連絡先に保存'}) }}</button>
                        </div>
                    </div>
                </div>
            </dialog>
        </Teleport>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import config from '../../params';
import { QR_DOTS, QR_SIZE } from '../../helpers/qr';
import { theme } from '../../helpers/theme';
import useLanguageStore from '../../stores/LanguageStore';

const COLORS = [
    {from: '#0b7f80', to: '#2f9e6e'},
    {from: '#d6336c', to: '#7b3fe4'},
    {from: '#1f7ad1', to: '#1aa3a3'},
    {from: '#c2410c', to: '#c21f5b'},
]
const corners = [[0, 0], [QR_SIZE - 7, 0], [0, QR_SIZE - 7]]

const language = useLanguageStore()
const dialog = ref(null)
const copied = ref(false)
const selected = ref(null)
const color = computed(() => COLORS[selected.value ?? (theme.value === 'light' ? 0 : 1)])
const copyLabel = computed(() => copied.value ? language.t({en: 'Copied', ja: 'コピーしました'}) : language.t({en: 'Copy link', ja: 'リンクをコピー'}))
// The server puts the contact file together, so nothing in the page's code holds the number
const canSave = !location.hostname.endsWith('github.io')
const save = () => location.assign('/api/contact')
const canShare = Boolean(navigator.share)

const open = () => dialog.value.showModal()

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
</script>

<style lang="scss" scoped>
.share {
	z-index: 5;
	&__button {
		-webkit-tap-highlight-color: transparent;
		width: 50px;
		height: 50px;
		padding: 0;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		transition: .4s;
	}
}

.qr {
	width: 100%;
	height: 100%;
	max-width: none;
	max-height: none;
	overflow: auto;
	color: #222;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	background: linear-gradient(160deg, var(--from), var(--to));
	&[open] {
		animation: appear .3s ease-out;
	}
	&__page {
		position: relative;
		box-sizing: border-box;
		min-height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		padding-top: 24px;
		// Faint dots instead of a plain fill
		background-image: radial-gradient(rgba(255, 255, 255, .16) 1.5px, transparent 2px);
		background-size: 22px 22px;
	}
	&__close {
		align-self: flex-start;
		margin-left: 18px;
		width: 42px;
		height: 42px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		background: rgba(0, 0, 0, .22);
		color: #fff;
	}
	&__card {
		position: relative;
		box-sizing: border-box;
		width: min(290px, calc(100% - 64px));
		margin-top: 40px;
		padding: 62px 30px 24px;
		border-radius: 28px;
		background: #fff;
		text-align: center;
		box-shadow: 0 18px 50px rgba(0, 0, 0, .25);
	}
	&__avatar {
		position: absolute;
		top: -42px;
		left: 50%;
		width: 84px;
		height: 84px;
		margin-left: -42px;
		border-radius: 50%;
	}
	&__code {
		display: block;
		width: 100%;
		height: auto;
	}
	&__name {
		margin-top: 18px;
		font-size: 22px;
		font-weight: 700;
		letter-spacing: .04em;
		color: var(--from);
	}
	&__sheet {
		box-sizing: border-box;
		width: 100%;
		max-width: 460px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 20px 20px 24px;
		border-radius: 24px 24px 0 0;
		background: #fff;
	}
	&__colors {
		display: flex;
		justify-content: center;
		gap: 16px;
		margin-bottom: 8px;
		& button {
			width: 44px;
			height: 44px;
			border-radius: 50%;
			border: 3px solid #fff;
			box-shadow: 0 0 0 2px transparent;
			transition: box-shadow .2s;
			&.active {
				box-shadow: 0 0 0 2px var(--from);
			}
		}
	}
	&__main, &__second {
		height: 50px;
		border-radius: 12px;
		font-size: 16px;
		font-weight: 700;
	}
	&__main {
		background: var(--from);
		color: #fff;
	}
	&__row {
		display: flex;
		& > * {
			flex: 1;
		}
	}
	&__second {
		display: flex;
		align-items: center;
		justify-content: center;
		background: transparent;
		color: var(--from);
	}
}

@keyframes appear {
	from {
		opacity: 0;
		transform: translateY(40px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.qr[open] {
		animation: none;
	}
}
</style>
