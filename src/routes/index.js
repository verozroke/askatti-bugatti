import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
    routes: [
        {path: '/:view(channel)?/:photo(\\d+)?', component: () => import('../pages/HomePage.vue')},
        {path: '/moderate', component: () => import('../pages/ModeratePage.vue')},
    ],
    history: createWebHashHistory()
})

export default router