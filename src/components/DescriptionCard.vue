<template>
    <CardWrapper>
                <div class="block__container">
                    <ul class="block__list" :style="{'padding': isMobile ? '0 20px 0 20px' : '0 0 0 60px'}">
                        <li v-for="block in infoStore.blocks" :key="block.id" class="element">
                            <div class="element__title">
                                {{ language.t(block.name) }}:
                            </div>
                            <div class="element__text">
                                <div v-for="field in block.fields" :key="language.t(field.key)" class="element__row"><span class="element__key">{{ language.t(field.key) }}:</span> {{ language.t(field.value) }}</div>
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



.block__list {
	padding: 0 0 0 60px;
	list-style: none;
	display: flex;
	flex-direction: column;
	min-height: 49em;
	padding-bottom: 10px !important;
}


.element {

	&__title {
		font-weight: 700;
		font-size: 16px;
		font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
		letter-spacing: 0.25em;
		margin: 0 0 0.4em 0;
		&:first-child {
			margin-top: 12px;
		}
	}
	&__line {
		margin: 1em 0 0 0;
		width: 100%;
		height: 0.5px;
	}
	&__text {
		height: auto;
		font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	}
}


.element__row {
	line-height: 1.45em;
}

.element__key {
	opacity: .6;
}

@media only screen and (max-width: 767px) {
	.element__title:first-child {
		margin-top: 11px;
	}
	.element__line {
		margin-top: .8em;
	}
}

#line-languages {
	display: none;
}


</style>
