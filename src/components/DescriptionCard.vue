<template>
    <CardWrapper>
                <div class="block__container">
                    <ul class="block__list" :class="{'block__list--mobile': isMobile}">
                        <li v-for="(block, index) in infoStore.blocks" :key="block.id" :style="{animationDelay: `${0.1 + index * 0.07}s`}" class="element">
                            <div class="element__title">
                                {{ language.t(block.name) }}
                            </div>
                            <div class="element__text">
                                <div v-for="field in block.fields" :key="language.t(field.key)" class="element__row"><span class="element__key">{{ language.t(field.key) }}</span><span class="element__value" :title="field.source">{{ language.t(field.value) }}</span></div>
                            </div>
                            <div :id="`line-${block.id}`" class="element__line"></div>
                        </li>
                    </ul>
                </div>
    </CardWrapper>
</template>

<script setup>
import CardWrapper from './layouts/CardWrapper.vue';
import useInfoStore from '../stores/InfoStore';

import useLanguageStore from '../stores/LanguageStore';

const infoStore = useInfoStore()
const language = useLanguageStore()
infoStore.loadWatching()

const props = defineProps({
	isMobile: Boolean,
})

</script>

<style lang="scss" scoped>

.block__container {
	width: 100%;
}

.block__list {
	// The left edge is covered by the profile card
	padding: 26px 20px 22px 66px;
	list-style: none;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	min-height: 49em;
	&--mobile {
		// Room for the round buttons in the corners
		padding: 48px 26px 44px;
	}
}

.element {
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	animation: rise .45s ease-out backwards;

	&__title {
		font-weight: 700;
		font-size: 15px;
		letter-spacing: 0.2em;
		margin: 0 0 0.4em 0;
	}
	&__row {
		display: flex;
		justify-content: space-between;
		gap: 14px;
		line-height: 1.35em;
	}
	&__key {
		opacity: .6;
		flex: none;
	}
	&__value {
		text-align: right;
	}
	&__line {
		margin: .7em 0 0 0;
		width: 100%;
		height: 1px;
		opacity: .25;
	}
}

#line-languages {
	display: none;
}

@keyframes rise {
	from {
		opacity: 0;
		transform: translateY(14px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.element {
		animation: none;
	}
}

</style>
