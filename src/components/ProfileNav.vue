<template>
    <div class="nav">
        <UIButtonLink
            v-for="(button, index) in socialMediaStore.buttons"
            :key="button.id"
            :name="language.t(button.name)"
            :link="button.link"
            :logoURL="button.logoURL"
            :style="{animationDelay: `${0.15 + index * 0.06}s`}"
        />
        <div class="nav__icons">
            <a
                v-for="(icon, index) in socialMediaStore.icons"
                :key="icon.id"
                :href="icon.link"
                :title="language.t(icon.name)"
                :aria-label="language.t(icon.name)"
                :style="{animationDelay: `${0.35 + index * 0.05}s`}"
                class="social"
                target="_blank"
            ><img :src="icon.logoURL" alt=""></a>
        </div>
        <div class="nav__more">
            <ShelfSheet/>
            <RouterLink to="/channel" class="more-button"><UIMoreIcon name="channel"/>{{ language.t({en: 'My channel', ja: 'チャンネル'}) }}</RouterLink>
            <GuestbookSheet/>
        </div>
    </div>
</template>

<script setup>
import UIMoreIcon from './UI/UIMoreIcon.vue';
import UIButtonLink from './UI/UIButtonLink.vue';
import ShelfSheet from './ShelfSheet.vue';
import { loadShelf } from '../helpers/shelf';
import GuestbookSheet from './GuestbookSheet.vue';
import useSocialMediaStore from '../stores/SocialMediaStore';
import useLanguageStore from '../stores/LanguageStore';
const socialMediaStore = useSocialMediaStore()
const language = useLanguageStore()


// Ahead of time, so the shelf opens at once
loadShelf()
</script>

<style lang="scss" scoped>
.nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    &__icons {
        display: flex;
        justify-content: space-between;
        margin-top: 14px;
    }
}

// Big and bright, so they ask to be pressed
.nav__more {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
    margin-top: 16px;
}

.nav__more :deep(.more-button) {
	-webkit-tap-highlight-color: transparent;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8px;
	width: 100%;
	line-height: 18px;
	background: none;
	font-family: 'Nunito', 'Zen Maru Gothic', sans-serif;
	font-size: 13px;
	font-weight: 600;
	white-space: nowrap;
	&:active .tile {
		transform: scale(.92);
	}
}

@media (hover: hover) {
	.nav__more :deep(.more-button:hover .tile) {
		transform: translateY(-4px) rotate(-4deg);
	}
}

.social {
    -webkit-tap-highlight-color: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    transition: .3s;
    animation: pop .4s cubic-bezier(.2, .8, .3, 1.4) backwards;
    & img {
        width: 22px;
        height: 22px;
        object-fit: contain;
    }
    &:hover {
        transform: translateY(-3px);
    }
    &:active {
        transform: scale(.94);
    }
}

@keyframes pop {
    from {
        opacity: 0;
        transform: scale(.6);
    }
}

@media (prefers-reduced-motion: reduce) {
    .social {
        animation: none;
    }
}
</style>
