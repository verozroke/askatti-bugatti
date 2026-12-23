<template>
    <div @mousemove="parallax($event)" ref="container" class="container" :class="{'container--gallery': isFeedOpen}" :style="background && {backgroundImage: `url(${background})`}">
        <Version v-if="!isFeedOpen"/>
		<BackgroundPicker v-if="!isFeedOpen"/>
		<transition name="feed">
			<ChannelFeed v-if="isFeedOpen" @close="closeFeed"/>
		</transition>
		<div v-show="!isFeedOpen" ref="blocker" class="blocker" :class="{'active': isCardOpen}">
			<ThemeButton class="theme"/>
			<LanguageButton class="language-button"/>
			<ShareButton class="share-button"/>
			<BookmarkButton v-if="!isMobile" @click="cardOpen" class="bookmark-button" :class="{'active': isCardOpen}"/>
			<transition name="fade-profile">
				<ProfileCard class="profile-card" style="z-index: 3"  :class="{'active': isCardOpen}"/>
			</transition>
			<transition name="description" :css="!isMobile">
				<DescriptionCard :is-mobile="isMobile" v-if="isCardOpen" class="description-card"/>
			</transition>
			<BookmarkButton class="switch-button" :class="{'active': isCardOpen}" v-if="isMobile" :is-mobile="isMobile" @click="cardOpen"/>
		</div>
    </div>
</template>

<script setup>
import ThemeButton from '../components/entities/ThemeButton.vue';
import LanguageButton from '../components/entities/LanguageButton.vue';
import ShareButton from '../components/entities/ShareButton.vue';
import Version from '../components/entities/Version.vue';
import { computed, defineAsyncComponent, nextTick, onUnmounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import BackgroundPicker from '../components/entities/BackgroundPicker.vue';
import { background, reducedMotion } from '../helpers/theme';
import ProfileCard from '../components/ProfileCard.vue';
import DescriptionCard from '../components/DescriptionCard.vue';
import BookmarkButton from '../components/entities/BookmarkButton.vue';


// The two cards side by side need about 750px
const mobileQuery = window.matchMedia('(max-width: 767px)')
const isMobile = ref(mobileQuery.matches)
const updateIsMobile = (e) => {
	isMobile.value = e.matches
}
mobileQuery.addEventListener('change', updateIsMobile)
onUnmounted(() => mobileQuery.removeEventListener('change', updateIsMobile))



// The channel's feed takes the place of the card and has an address of its own, so the phone's Back works too
const ChannelFeed = defineAsyncComponent(() => import('../components/ChannelFeed.vue'))
const route = useRoute()
const router = useRouter()
const isFeedOpen = computed(() => route.params.view === 'channel')
watch(isFeedOpen, () => window.scrollTo(0, 0), {flush: 'post'})
const closeFeed = () => (window.history.state?.back ? router.back() : router.replace('/'))

const isCardOpen = ref(false)
const blocker = ref(null)
let isTurning = false
const cardOpen = async () => {
	if (!isMobile.value || reducedMotion() || !blocker.value.animate) {
		isCardOpen.value = !isCardOpen.value
		return
	}
	// On a phone the card and its round buttons turn over as one piece:
	// edge-on, swap the side, then the rest of the way
	if (isTurning) return
	isTurning = true
	const turn = (from, to, easing) => blocker.value.animate(
		[{transform: `perspective(1400px) rotateY(${from}deg)`}, {transform: `perspective(1400px) rotateY(${to}deg)`}],
		{duration: 300, easing, fill: 'forwards'}
	)
	let out, back
	try {
		out = turn(0, 90, 'ease-in')
		await out.finished
		isCardOpen.value = !isCardOpen.value
		await nextTick()
		back = turn(-90, 0, 'ease-out')
		await back.finished
	} finally {
		out?.cancel()
		back?.cancel()
		isTurning = false
	}
}

const container = ref(null)
const parallax = (e) => {
	if(!isMobile.value) {
		let _w = window.innerWidth/2;
		let _h = window.innerHeight/2;
		let _mouseX = e.clientX;
		let _mouseY = e.clientY;
		let _depth1 = `${50 - (_mouseX - _w) * 0.01}% ${50 - (_mouseY - _h) * 0.01}%`;
			let _depth2 = `${50 - (_mouseX - _w) * 0.02}% ${50 - (_mouseY - _h) * 0.02}%`;
			let _depth3 = `${50 - (_mouseX - _w) * 0.06}% ${50 - (_mouseY - _h) * 0.06}%`;
			let x = `${_depth3}, ${_depth2}, ${_depth1}`;
		container.value.style.backgroundPosition = x;
		if (!reducedMotion()) {
			container.value.style.setProperty('--rx', `${(_h - _mouseY) / _h * 3}deg`)
			container.value.style.setProperty('--ry', `${(_mouseX - _w) / _w * 4}deg`)
		}
	}
}

</script>

<style lang="scss" scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300&display=swap');


.blocker {
	display: flex;
	position: relative;
	transition: transform .4s ease-out;
	transform: translateX(var(--shift, 0)) perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
}


.theme {
	position: absolute;
	top: -25px;
	right: -25px;
}

.language-button {
	position: absolute;
	top: -25px;
	left: -25px;
}

.share-button {
	position: absolute;
	bottom: -11px;
	right: -11px;
}

.container {
	width: 100%;
	padding: 40px 0;
	font-family: 'Nunito', sans-serif;
    overflow: hidden;
    min-width: 100%;
	min-height: 100vh;
    background-attachment: fixed;
    background-position: 50% 50%;
	background-repeat: no-repeat;
    display: flex;
    justify-content: center;
    align-items: center;
	position: relative;
	// object-fit: fill;
}


.container--gallery, .container--gallery.container {
	padding: 0;
	align-items: stretch;
	overflow: visible;
}

.bookmark-button {
	position: absolute;
	top: 50%;
	margin-top: -25px;
	left: -25px;
}

.switch-button {
	position: absolute;
	bottom: -25px;
	left: 50%;
	margin-left: -25px;
}

.description-card {
	position: absolute;
	left: 85%;
	transition: .4s;
}

.profile-card {
	transition: .4s;
	&.active {
		transition: .4s;
	}
}

.blocker.active {
	--shift: -10.5em;
}

.description {
	&-enter-from {
		left: 0;
	}
	&-enter-to {
		left: 85%;
	}
	&-enter-active {
		transition: .4s;
	}
	&-leave-from {
		left: 85%;
	}
	&-leave-to {
		left: 0;
	}
	&-leave-active {
		transition: .4s;
	}
}


.fade-profile {
	&-enter-from {
		opacity: 0;
	}
	&-enter-to {
		opacity: 1;
	}
	&-enter-active {
		transition: .4s;
	}
	&-leave-from {
		opacity: 1;
	}
	&-leave-to {
		opacity: 0;
	}
	&-leave-active {
		transition: .4ss;
	}
}


// Only on the way in: on the way out the card is back at once
.feed-enter-active {
	transition: opacity .3s, transform .3s ease-out;
}

.feed-enter-from {
	opacity: 0;
	transform: translateY(24px);
}

.feed-leave-active {
	display: none;
}

@media only screen and (max-width: 767px) {
	.container {
		padding: 40px 0 56px;
	}
	.blocker, .blocker.active {
		transform: none;
	}
	.profile-card, .description-card {
		transition: none;
	}
	.profile-card.active {
		transition: none;
		visibility: hidden;
	}
	.description-card {
		position: absolute;
		z-index: 4;
		left: 0;
	}
}

@media (prefers-reduced-motion: reduce) {
	.profile-card, .profile-card.active, .description-card, .feed-enter-active {
		transition: none;
	}
}

</style>
