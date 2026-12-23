<template>
    <span class="tile" :class="`tile--${name}`" aria-hidden="true">
        <!-- Books on a shelf -->
        <svg v-if="name === 'shelf'" viewBox="0 0 32 32">
            <rect x="5" y="6" width="5.5" height="19" rx="1.4"/>
            <rect x="12" y="9.5" width="5.5" height="15.5" rx="1.4" opacity=".75"/>
            <rect x="20.2" y="7" width="5.5" height="18" rx="1.4" transform="rotate(-14 23 25)"/>
            <rect x="3" y="26.4" width="26" height="2.4" rx="1.2"/>
        </svg>
        <!-- A picture with one more behind it -->
        <svg v-else-if="name === 'channel'" viewBox="0 0 32 32">
            <path d="M9 4.5h15.5A4 4 0 0 1 28.500 8.500V20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
            <path fill-rule="evenodd" d="M6.500 9h15A3.500 3.500 0 0 1 25 12.500v12a3.500 3.500 0 0 1-3.500 3.500h-15A3.500 3.500 0 0 1 3 24.500v-12A3.500 3.500 0 0 1 6.500 9Zm2.300 3.600a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400ZM5.800 25.200h16.400l-5.700-8.200-4.400 5.600-2.200-2.300Z"/>
        </svg>
        <!-- A few kind words -->
        <svg v-else viewBox="0 0 32 32">
            <path fill-rule="evenodd" d="M8 4.500h16a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-8.500l-6 4.700a.9.9 0 0 1-1.500-.7v-4a5 5 0 0 1-5-5v-10a5 5 0 0 1 5-5Zm8 15.800c3.900-2.500 5.700-4.600 5.700-6.900 0-1.900-1.400-3.200-3-3.200-1.100 0-2.100.6-2.700 1.600-.6-1-1.600-1.600-2.700-1.600-1.600 0-3 1.300-3 3.200 0 2.300 1.800 4.400 5.700 6.900Z"/>
        </svg>
    </span>
</template>

<script setup>
defineProps({name: String})
</script>

<style lang="scss" scoped>
.tile {
	display: grid;
	place-items: center;
	width: 58px;
	height: 58px;
	border-radius: 18px;
	box-shadow: 0 6px 14px rgba(0, 0, 0, .22), inset 0 1px 0 rgba(255, 255, 255, .35);
	transition: transform .25s cubic-bezier(.2, .8, .3, 1.6);
	animation: arrive .5s cubic-bezier(.2, .8, .3, 1.4) backwards;
	&--shelf {
		background: #ef8a2b;
		animation-delay: .6s;
	}
	&--channel {
		background: #0c9a94;
		animation-delay: .68s;
	}
	&--guestbook {
		background: #e5446d;
		animation-delay: .76s;
	}
	& svg {
		width: 32px;
		height: 32px;
		fill: #fff;
	}
}

@keyframes arrive {
	from {
		opacity: 0;
		transform: scale(.6) rotate(-12deg);
	}
}

@media (prefers-reduced-motion: reduce) {
	.tile {
		animation: none;
		transition: none;
	}
}
</style>
