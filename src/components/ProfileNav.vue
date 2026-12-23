<template>
    <div class="nav">
        <UIButtonLink
            v-for="button in socialMediaStore.buttons" 
            :key="button.id" 
            :name="button.name" 
            :link="button.link"
            :logoURL="button.logoURL"
            :half="button.half"
        />        
    </div>
</template>

<script setup>
import UIButtonLink from './UI/UIButtonLink.vue';
import useSocialMediaStore from '../stores/SocialMediaStore';
const socialMediaStore = useSocialMediaStore()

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