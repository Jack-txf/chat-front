import type {AxiosError, AxiosRequestConfig, AxiosResponse} from 'axios';
import axios from 'axios';
import {allChatStorage} from './storage.ts'
import { allChatStore} from "../store/index.ts";
import {toRefs} from "vue";
const state= allChatStore();
const {hasLogin, nick, username} = toRefs(state);

// 基本配置
const http = axios.create({
    // baseURL: 'http://127.0.0.1:9005/api',
    baseURL: '/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE'
    }
});

// 请求拦截器
http.interceptors.request.use(
    (config: AxiosRequestConfig): any => {
        //在headers后加一个!告诉ts这个东西是一定存在的
        config.headers!.Chattoken = allChatStorage.get('chattoken');
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
http.interceptors.response.use(
    (response: AxiosResponse) => {
        // 对响应数据进行处理，例如统一处理错误码
        if (response.data.code == 4444 ) { // 返回的是错误结果
            allChatStorage.clear();
            hasLogin.value = false;
            nick.value = '';
            username.value = ''
        }

        return response.data;
    },
    (error: AxiosError) => {
        // 处理错误响应
        return Promise.reject(error);
    }
);

export default http;