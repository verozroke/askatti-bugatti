<template>
    <button :class="{'btn-about': !isMobile, 'btn-switch': isMobile}"><img :src="link" alt=""></button>
</template>

<script setup>

const props = defineProps({
	isMobile: Boolean,
})

const link = props.isMobile ? '/askatti-bugatti/img/switch.svg' : '/askatti-bugatti/img/arrow-up.svg'

</script>

<style lang="scss" scoped>
.btn-about, .btn-switch {
	-webkit-tap-highlight-color: transparent;
	display: flex;
	justify-content: center;
	align-items: center;
	width: 50px;
	height: 50px;
	padding: 0;
	border-radius: 50%;
	z-index: 5;
	transition: .4s;
}

.btn-about {
	transform: rotate(-90deg);
	& img {
		height: 16px;
		width: 16px;
		transition: .4s;
	}
	&.active img {
		transform: rotate(180deg);
	}
}

.btn-switch img {
	height: 24px;
	width: 24px;
	transition: transform .7s;
}

.btn-switch.active img {
	transform: rotate(180deg);
}
</style>
