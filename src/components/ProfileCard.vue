<template>
    <CardWrapper>
        <div class="profile">
			<ProfileAvatar/>
			<ProfileNav/>
            <div @click="() => (isMobile ? isLinksVisible = !isLinksVisible : '')" @mouseenter="() => ( !isMobile ? isLinksVisible = true : '')" @mouseleave="() => ( !isMobile ? isLinksVisible = false : '')" class="caption">
                <transition name="caption-title">
                    <div v-if="!isLinksVisible" class="caption__title">{{ language.t({en: 'love ellen', ja: 'エレン大好き'}) }}<p class="r">{{ '<3' }}</p></div>
                </transition>
                <transition name="clipboard">
                    <div v-if="isLinksVisible" class="clipboard-icons">
                        <div v-if="isMobile" class="clipboard-icons__row">
                            <a href="https://discordapp.com/users/505723504948412416" class="clipboard-icons__discord">
                                <img :src="socialMediaStore.clippies[0].logoURL" alt="" id="discord">
                                {{ language.t(socialMediaStore.clippies[0].name) }}
                            </a>
                        </div>
                        <div v-else class="clipboard-icons__row">
                            <div @click="$emit('clip', socialMediaStore.clippies[0].link)" class="clipboard-icons__discord">
                                <img :src="socialMediaStore.clippies[0].logoURL" alt="" id="discord">
                                {{ language.t(socialMediaStore.clippies[0].name) }}
                            </div>
                        </div>
                    </div>
                </transition>
            </div>
        </div>
    </CardWrapper>
</template>

<script setup>
import CardWrapper from './layouts/CardWrapper.vue';
import ProfileNav from './ProfileNav.vue';
import ProfileAvatar from './ProfileAvatar.vue';
import useSocialMediaStore from '../stores/SocialMediaStore';
import useLanguageStore from '../stores/LanguageStore';
import { ref } from 'vue';


const props = defineProps({
    isMobile: Boolean,
})

const socialMediaStore = useSocialMediaStore()
const language = useLanguageStore()


const isLinksVisible = ref(false)




</script>

<style lang="scss" scoped>


.profile {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    min-height: 49em;
    padding: 44px 26px 22px;
	align-items: center;
	transition: .4s;
}

.caption {
	margin: 0;
	display: flex;
	justify-content: center;
	align-items: center;
	text-align: center;
	height: 3.3em;
	border-radius: 0;
    
	min-width: min(20em, 100%); 
	font-family: 'Montserrat', 'Zen Maru Gothic', sans-serif;
	letter-spacing: .5em;
    &__title {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        border-radius: 0;
        font-family: 'Montserrat', 'Zen Maru Gothic', sans-serif;
        letter-spacing: .5em;
        font-size: 16px;
    }
}

.clipboard-icons {
	margin: 17px 0 0 0;
	justify-content: space-between;
	align-items: center;
	-webkit-tap-highlight-color: transparent; 
	text-align: center;
	height: 3.3em;
	min-width: min(20em, 100%); 
	font-family: 'Montserrat', 'Zen Maru Gothic', sans-serif;
	letter-spacing: .2em;
	font-size: 12px;
	&__row {
		display: flex;
		justify-content: center;
	}
	&__discord {
		cursor: pointer;

		display: flex;
		align-items: center;
		& img {
			margin: 0 5px 0 0;
		}
		&:hover {
			transition: .3s;
		}
	}
}


#discord {
	width: 20px;
	height: 20px;
}


.caption-title {
    &-enter-from {
        opacity: 0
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
        transition: .4s;
    }
}

.clipboard {
    &-enter-from {
        opacity: 0;
    }
    &-enter-active {
        transition: .4s;
    }
    &-leave-to {
        opacity: 0;
    }
    &-leave-active {
        transition: .4s;
    }
}


.r {
    color: red;
    font-weight: 700;
    margin-left: 10px;
    animation: heartbeat 1.6s ease-in-out infinite;
}



@keyframes heartbeat {
    0%, 40%, 100% { transform: scale(1); }
    10%, 30% { transform: scale(1.18); }
    20% { transform: scale(1.02); }
}

@media (prefers-reduced-motion: reduce) {
    .r { animation: none; }
}
</style>