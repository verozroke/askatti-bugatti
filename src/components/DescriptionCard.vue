<template>
    <CardWrapper>
                <div class="block__container">
                    <ul class="block__list" :style="{'padding': isMobile ? '0 20px 0 20px' : '0 0 0 60px'}">
                        <li v-for="block in infoStore.blocks" :key="block.name" class="element">
                            <div class="element__title">
                                {{ block.name }}:
                            </div>
                            <div class="element__text">
                                <span v-for="field in block.fields" :key="block.key">{{ field.key }}:  {{ field.value }}<br></span>
                            </div>
                            <div :id="`line-${block.name}`" class="element__line"></div>
                        </li>
                    </ul>
                </div>
    </CardWrapper>
</template>

<script setup>
import CardWrapper from './layouts/CardWrapper.vue';
import useInfoStore from '../stores/InfoStore';

const infoStore = useInfoStore()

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
	padding-bottom: 20px !important;
}


.element {

	&__title {
		font-weight: 700;
		font-size: 16px;
		font-family: 'Nunito';
		letter-spacing: 0.25em;
		margin: 0 0 0.5em 0;
		&:first-child {
			margin-top: 20px;
		}
	}
	&__line {
		margin: 1.5em 0 0 0;
		width: 100%;
		height: 0.5px;
	}
	&__text {
		height: auto;
		font-family: 'Nunito';
	}
}


.element__text > span {
	line-height: 1.6em;
}

@media only screen and (max-width: 767px) {
	.element__title:first-child {
		margin-top: 14px;
	}
	.element__line {
		margin-top: 1.1em;
	}
}

#line-Language-Knowing {
	display: none;
}


</style>
