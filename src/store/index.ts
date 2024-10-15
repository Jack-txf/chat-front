import { defineStore } from 'pinia'

export const allChatStore = defineStore('home',{
    state:()=>{
        return{
            hasLogin:false,
            num:0
        }
    },

    actions:{
        changeNum(){
            this.num ++
        }
    },
    getters:{
        getNum:state=>state.num,
        getHasLogin:state => state.hasLogin
    },
    //数据持久化配置 这里是当前所有变量都持久化
    persist:true
})