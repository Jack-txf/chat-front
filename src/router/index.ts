import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "aiChat",
        component: () => import("../pages/AiChat.vue")
    },
    {
        path: "/test",
        name: "home",
        component: () => import("../pages/Index.vue")
    },
    {
        path: "/code",
        name: "code",
        component: () => import("../pages/TestCode.vue")
    },
    {
        path: "/chatWithGPT",
        name: "gpt",
        component: () => import("../pages/ChatWithGPT.vue")
    }
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});