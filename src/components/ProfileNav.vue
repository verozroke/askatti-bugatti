<template>
    <div class="nav">
        <UIButtonLink
            v-for="(button, index) in socialMediaStore.buttons" 
            :key="button.id" 
            :name="language.t(button.name)" 
            :link="button.link"
            :logoURL="button.logoURL"
            :half="button.half"
            :logo-id="button.id"
            :style="{animationDelay: `${0.15 + index * 0.06}s`}"
        />        
    </div>
</template>

<script setup>
import UIButtonLink from './UI/UIButtonLink.vue';
import useSocialMediaStore from '../stores/SocialMediaStore';
import useLanguageStore from '../stores/LanguageStore';
const socialMediaStore = useSocialMediaStore()
const language = useLanguageStore()

</script>

<style lang="scss" scoped>
.nav {
    margin: 0 0 0 0;
    display: flex;
    flex-flow: row wrap;
    justify-content: space-between;
    align-content: space-between;
    width: 22em;
    max-width: calc(100% - 2em);
    height: 350px;
}
</style>