<template>
  <div class="opt-all">
    <a-layout>
      <a-layout-sider theme="light">
          <ul>
            <li v-show="!hasLogin" @click="nowOpt = 1" :class="nowOpt == 1 ? 'li-active' : ''">
              <span><FlagTwoTone style="font-size: 20px" /></span>
              <span>登录/注册</span> <br/>
              <a-button @click="toSpringAI()">去 AI聊天</a-button>
            </li>
            <li v-show="hasLogin" @click="nowOpt = 2" :class="nowOpt == 2 ? 'li-active' : ''">
              <span><ScheduleOutlined style="font-size: 20px" /></span>
              <span>个人信息</span>
            </li>
            <li v-show="hasLogin" @click="nowOpt = 3" :class="nowOpt == 3 ? 'li-active' : ''">
              <span><UsergroupAddOutlined style="font-size: 20px" /></span>
              <span>添加好友/群聊</span>
            </li>
            <li v-show="hasLogin" @click="nowOpt = 4" :class="nowOpt == 4 ? 'li-active' : ''">
              <span><WhatsAppOutlined style="font-size: 20px" /></span>
              <span>创建群聊</span>
            </li>
            <li v-show="hasLogin" @click="nowOpt = 5" :class="nowOpt == 5 ? 'li-active' : ''">
              <a-badge :count="badges" :overflow-count="99" size="small">
                <span :class="nowOpt == 5 ? 'li-active sp' : 'sp'">
                  <span><CommentOutlined style="font-size: 20px" /></span>
                  <span>消息处理</span>
                </span>
              </a-badge>
            </li>
          </ul>
      </a-layout-sider>

      <a-layout-content>
          <div>
            <SignRegister v-if="!hasLogin" @updateValue="updateNowOpt"/>
            <UserInfo v-if="2 == nowOpt && hasLogin"/>
            <AddOther v-if="3 == nowOpt && hasLogin"/>
            <CreateGroup v-if="4 == nowOpt && hasLogin"/>
            <MessageTackle v-if="5 == nowOpt && hasLogin"/>
          </div>
      </a-layout-content>

    </a-layout>
  </div>
</template>

<script setup lang="ts">
import {
  FlagTwoTone,
  UsergroupAddOutlined,
  ScheduleOutlined,
  WhatsAppOutlined,
  CommentOutlined
} from '@ant-design/icons-vue';
import {onBeforeMount, ref, toRefs} from "vue";
import SignRegister from "./SignRegister.vue";
import UserInfo from "./UserInfo.vue";
import AddOther from "./AddOther.vue";
import CreateGroup from "./CreateGroup.vue";
import MessageTackle from "./MessageTackle.vue";

import {allChatStore} from "../../store";
const state = allChatStore();
const {hasLogin} = toRefs(state)

import { useRouter } from 'vue-router'
const router = useRouter()

const toSpringAI = () => {
  router.push({
    name:"gpt"
  })
}

// 定义emits
const emit = defineEmits(['connectWebsocket']);
// 父组件传过来的未读消息徽章数
const props = defineProps<{
  badges:number
}>()

const nowOpt = ref<number>(1); // 现在选的是哪个菜单
const updateNowOpt = (newVal:number) =>{ // 传递给子组件的方法，子组件登录成功了，会调用这个
  nowOpt.value = newVal;
  // flushFriendsList();
  emit('connectWebsocket'); // 执行父组件传过来的方法
}

const flashStatus = () => {
  if ( !hasLogin.value ) nowOpt.value = 1;
  else nowOpt.value = 2;
}

onBeforeMount(()=>{
  flashStatus();
  // if (hasLogin.value) flushFriendsList(); //刷新好友列表
})
</script>

<style scoped>
.opt-all{
  margin-top: 20px;
}
ul{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 40vh;
}
ul>li{
  height: 30px;
  margin-top: 20px;
  list-style: none;
  transition: 0.3s;
  cursor: pointer;
  line-height: 30px;
  text-align: center;
}
ul>li:hover{
  color: deepskyblue;
}
.li-active{
  color: #03bcff;
}
.sp:hover{
  color: #03bcff;
  transition: 0.3s;
}
</style>