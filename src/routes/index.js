import { createRouter, createWebHashHistory } from "vue-router";

// Every visit begins with the card, even when a phone brings back the tab with the gallery
if (/^#\/channel(\/|$)/.test(window.location.hash)) window.history.replaceState(null, '', '#/')

const router = createRouter({
    routes: [
        {path: '/:view(channel)?/:photo(\\d+)?', component: () => import('../pages/HomePage.vue')},
        {path: '/moderate', component: () => import('../pages/ModeratePage.vue')},
    ],
    history: createWebHashHistory()
})

export default router