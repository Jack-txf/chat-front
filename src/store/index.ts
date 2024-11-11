import { defineStore } from 'pinia'

export const allChatStore = defineStore('home',{
    state:()=>{
        return{
            hasLogin:false,
            nick: '',
            username: ''
        }
    },

    actions:{
        clearState() {
            this.hasLogin = false;
            this.nick = '';
        }
    },
    getters:{
        getNum:state=>state.nick,
        getHasLogin:state => state.hasLogin,
        getUsername:state => state.username
    },
    //数据持久化配置 这里是当前所有变量都持久化
    persist:true
})