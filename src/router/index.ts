import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        component: () => import("../pages/Index.vue")
    }
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});