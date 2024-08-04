import axios from 'axios';
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// 基本配置
const http = axios.create({
    baseURL: 'http://your-api-base-url',
    timeout: 5000
});

// 请求拦截器
http.interceptors.request.use(
    (config: AxiosRequestConfig): any => {
        // 在这里添加请求头信息，如 token 等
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
        return response.data;
    },
    (error: AxiosError) => {
        // 处理错误响应
        return Promise.reject(error);
    }
);

export default http;