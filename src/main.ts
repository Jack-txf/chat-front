import { createApp } from 'vue'
import './style.css';
import App from './App.vue';

// 引入组件及其样式
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

// emoji表情
// 导入样式
import 'vue3-emoji-picker/css'

// 引入animate动画库
// import 'animate.css'

// 引入路由
import {router} from "./router";

createApp(App)
    .use(router).use(Antd)
    .mount('#app')
