import { createApp } from 'vue'
import './style.css';
import App from './App.vue';

// 引入组件及其样式
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

// emoji表情
// 导入样式
import 'vue3-emoji-picker/css'

// 引入pinia
import { createPinia } from 'pinia'

// 引入animate动画库
// import 'animate.css'

// 引入路由
import {router} from "./router";

// 1 引入数据持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
// 2 pinia使用数据持久化插件
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)


createApp(App)
    .use(router).use(Antd).use(pinia)
    .mount('#app')
