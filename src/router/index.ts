import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    // {
    //     path: "/",
    //     name: "home",
    //     component: () => import("../pages/Index.vue")
    // },
    {
        path: "/",
        name: "aiChat",
        component: () => import("../pages/AiChat.vue")
    }
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});