<template>
    <CardWrapper>
        <div class="profile">
			<ProfileAvatar/>
			<ProfileNav/>
            <div class="caption">
                {{ language.t({en: 'love ellen', ja: 'エレン大好き'}) }}<p class="r">{{ '<3' }}</p>
            </div>
        </div>
    </CardWrapper>
</template>

<script setup>
import CardWrapper from './layouts/CardWrapper.vue';
import ProfileNav from './ProfileNav.vue';
import ProfileAvatar from './ProfileAvatar.vue';
import useLanguageStore from '../stores/LanguageStore';


const language = useLanguageStore()
</script>

<style lang="scss" scoped>


.profile {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    min-height: 52em;
    gap: 16px;
    padding: 40px 26px 18px;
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
	font-size: 16px;
	letter-spacing: .5em;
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